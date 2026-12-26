import Foundation
import MCP
import Network
import Testing
@testable import Tic

/// The socket end to end: an SDK `Client` connects to `MCPService` over the Unix socket, completes
/// the handshake, lists tools, and its disconnect is noticed (the session count drops).
@Suite("MCP service")
struct MCPServiceTests {
    @Test("a client completes the handshake over the Unix socket, and leaving is noticed")
    func handshakeOverSocket() async throws {
        let path = NSTemporaryDirectory() + "tic-\(UUID().uuidString.prefix(8)).sock"
        let service = MCPService(database: try AppDatabase.makeInMemory(), socketPath: path)
        try service.start()
        defer { service.stop() }

        let client = Client(name: "test", version: "0")
        let transport = NetworkTransport(
            connection: NWConnection(to: .unix(path: path), using: .tcp),
            heartbeatConfig: .init(enabled: false),
            reconnectionConfig: .init(enabled: false)
        )
        let handshake = try await client.connect(transport: transport)
        #expect(handshake.serverInfo.name == "Tic")
        #expect(service.connectionCount == 1)

        let listed = try await client.listTools()
        #expect(listed.tools.contains { $0.name == "create_note" })
        #expect(listed.tools.contains { $0.name == "get_note" })

        await client.disconnect()
        for _ in 0..<40 where service.connectionCount != 0 {   // EOF reaches the server asynchronously
            try await Task.sleep(for: .milliseconds(50))
        }
        #expect(service.connectionCount == 0)
    }

    @Test("clients advertising object-valued experimental capabilities can initialize and list tools",
          .timeLimit(.minutes(1)))
    func experimentalCapabilities() async throws {
        let path = NSTemporaryDirectory() + "tic-\(UUID().uuidString.prefix(8)).sock"
        let service = MCPService(database: try AppDatabase.makeInMemory(), socketPath: path)
        try service.start()
        defer { service.stop() }

        let transport = NetworkTransport(
            connection: NWConnection(to: .unix(path: path), using: .tcp),
            heartbeatConfig: .init(enabled: false),
            reconnectionConfig: .init(enabled: false)
        )
        try await transport.connect()
        var replies = await transport.receive().makeAsyncIterator()

        try await transport.send(Data(#"{"jsonrpc":"2.0","id":"ping","method":"ping"}"#.utf8))
        let pong = try await replies.next()
        let ping = try JSONDecoder().decode(Response<Ping>.self, from: #require(pong))
        #expect(ping.id == "ping")

        // The SDK client can't express the capability objects sent by clients such as Codex.
        let request = """
            {"jsonrpc":"2.0","id":0,"method":"initialize","params":{\
            "protocolVersion":"2025-06-18","clientInfo":{"name":"test","version":"1"},\
            "capabilities":{"experimental":{"codex/auth-change":{},"other":{"enabled":true}}}}}
            """
        try await transport.send(Data(request.utf8))
        let response = try await replies.next()
        let handshake = try JSONDecoder().decode(Response<Initialize>.self, from: #require(response))
        #expect(handshake.id == 0)
        #expect(try handshake.result.get().protocolVersion == "2025-06-18")

        try await transport.send(Data(#"{"jsonrpc":"2.0","method":"notifications/initialized"}"#.utf8))
        try await transport.send(Data(#"{"jsonrpc":"2.0","id":1,"method":"tools/list"}"#.utf8))
        let listed = try await replies.next()
        let tools = try JSONDecoder().decode(Response<ListTools>.self, from: #require(listed))
        #expect(try tools.result.get().tools.contains { $0.name == "list_notes" })
        await transport.disconnect()
    }

    @Test("initialize keeps string-valued experimental entries and standard capabilities")
    func preservesCapabilities() throws {
        let request = """
            {"jsonrpc":"2.0","id":"init","method":"initialize","params":{"capabilities":{
              "experimental":{"legacy":"yes","nested":{"enabled":true}},"roots":{"listChanged":true}
            }}}
            """
        let data = try #require(MCPHandshakeTransport.initializeRequest(Data(request.utf8)))
        let decoded = try JSONDecoder().decode(Request<Initialize>.self, from: data)
        #expect(decoded.id == "init")
        #expect(decoded.params.capabilities.experimental == ["legacy": "yes"])
        #expect(decoded.params.capabilities.roots?.listChanged == true)
    }

    @Test("stop removes the socket so a proxy fails fast")
    func stopRemovesSocket() throws {
        let path = NSTemporaryDirectory() + "tic-\(UUID().uuidString.prefix(8)).sock"
        let service = MCPService(database: try AppDatabase.makeInMemory(), socketPath: path)
        try service.start()
        #expect(FileManager.default.fileExists(atPath: path))
        service.stop()
        #expect(!FileManager.default.fileExists(atPath: path))
    }
}
