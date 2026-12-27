import Foundation
import Testing
@testable import Tic

@Suite("MCP client instructions")
struct MCPClientsTests {
    @Test("every client embeds the live executable path and launches with --mcp")
    func snippetsCarryTheExecutable() {
        let exe = "/Applications/Tic.app/Contents/MacOS/Tic"
        let clients = MCPClients.all(executablePath: exe)
        #expect(clients.contains { $0.name == "Claude Desktop" })
        #expect(clients.contains { $0.name == "Claude Code" })
        for client in clients {
            #expect(client.snippet.contains(exe), "\(client.name) is missing the executable path")
            #expect(client.snippet.contains("--mcp"), "\(client.name) is missing the --mcp flag")
        }
    }

    @Test("file-based clients name a config path; command-based ones don't")
    func installKinds() {
        let clients = MCPClients.all(executablePath: "/x/Tic")
        let claudeDesktop = clients.first { $0.name == "Claude Desktop" }
        #expect(claudeDesktop?.configPath?.contains("claude_desktop_config.json") == true)
        let claudeCode = clients.first { $0.name == "Claude Code" }
        #expect(claudeCode?.configPath == nil)                       // CLI install
        // User scope: without it the server is added for one project only.
        #expect(claudeCode?.snippet.hasPrefix("claude mcp add --scope user tic -- ") == true)
    }

    @Test("Grok Build and VS Code offer install deeplinks; file clients don't")
    func deeplinks() {
        let clients = MCPClients.all(executablePath: "/Applications/Tic.app/Contents/MacOS/Tic")
        let grok = clients.first { $0.name == "Grok Build" }
        #expect(grok?.deeplink?.hasPrefix("cursor://") == true)   // it kept Cursor's scheme
        #expect(grok?.deeplink?.contains("config=") == true)
        let vscode = clients.first { $0.name == "VS Code" }
        #expect(vscode?.deeplink?.hasPrefix("vscode:mcp/install?") == true)
        #expect(clients.first { $0.name == "Claude Desktop" }?.deeplink == nil)
    }

    @Test("renamed clients show their old name, and point at the config file they read now")
    func renamedClients() {
        let clients = MCPClients.all(executablePath: "/x/Tic")
        let grok = clients.first { $0.name == "Grok Build" }
        #expect(grok?.label == "Grok Build (formerly Cursor)")
        #expect(grok?.configPath == "~/.cursor/mcp.json")
        let devin = clients.first { $0.name == "Devin Desktop" }
        #expect(devin?.label == "Devin Desktop (formerly Windsurf)")
        #expect(devin?.configPath == "~/.config/devin/mcp_config.json")
        #expect(clients.first { $0.name == "Zed" }?.label == "Zed")
    }

    @Test("JSON snippets parse, with the command and its arguments where clients look for them")
    func jsonSnippets() throws {
        for client in MCPClients.all(executablePath: "/x/Tic") where client.snippet.hasPrefix("{") {
            let root = try #require(try JSONSerialization.jsonObject(with: Data(client.snippet.utf8)) as? [String: Any])
            let servers = try #require((root["mcpServers"] ?? root["context_servers"]) as? [String: Any])
            let tic = try #require(servers["tic"] as? [String: Any], "\(client.name)")
            #expect(tic["command"] as? String == "/x/Tic", "\(client.name)")
            #expect(tic["args"] as? [String] == ["--mcp"], "\(client.name)")
        }
    }
}
