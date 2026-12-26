import Foundation
import MCP

/// swift-sdk 0.12.1 decodes experimental client capabilities as [String: String] before
/// calling the initialize hook. MCP allows objects here (modelcontextprotocol/swift-sdk#287).
/// Adapt the framed request until Tic can use SDK 1.x, which requires macOS 15.
actor MCPHandshakeTransport: Transport {
    private let network: NetworkTransport
    private(set) lazy var logger = network.logger

    init(_ network: NetworkTransport) {
        self.network = network
    }

    func connect() async throws { try await network.connect() }
    func disconnect() async { await network.disconnect() }
    func send(_ data: Data) async throws { try await network.send(data) }

    func receive() -> AsyncThrowingStream<Data, Error> {
        AsyncThrowingStream { continuation in
            let reader = Task {
                do {
                    var awaitingInitialize = true
                    for try await data in await network.receive() {
                        if awaitingInitialize, let request = Self.initializeRequest(data) {
                            awaitingInitialize = false
                            continuation.yield(request)
                        } else {
                            continuation.yield(data)
                        }
                    }
                    continuation.finish()
                } catch {
                    continuation.finish(throwing: error)
                }
            }
            continuation.onTermination = { _ in reader.cancel() }
        }
    }

    /// A discovery request or ping may precede initialize. Leave those and all tool traffic alone.
    static func initializeRequest(_ data: Data) -> Data? {
        guard var request = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              request["method"] as? String == Initialize.name else { return nil }
        guard var params = request["params"] as? [String: Any],
              var capabilities = params["capabilities"] as? [String: Any],
              let experimental = capabilities["experimental"] as? [String: Any] else { return data }

        let retained = experimental.filter { !($0.value is [String: Any]) }
        guard retained.count != experimental.count else { return data }
        capabilities["experimental"] = retained
        params["capabilities"] = capabilities
        request["params"] = params
        return (try? JSONSerialization.data(withJSONObject: request)) ?? data
    }
}
