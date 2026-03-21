# System Architecture

The **Antigravity Zapier & Figma MCP Configurator** is a lightweight Node.js command-line interface. It acts as an integration bridge between remote Model Context Protocol (MCP) authentication endpoints and the local configuration schema expected by the Antigravity engine.

## Conceptual Data Flow

```mermaid
flowchart TD
    A[User Executes CLI] --> B{CLI Initialized}
    B -->|Interactive Prompts| C[Capture Zapier URL]
    B -->|Secure Prompts| D[Capture Figma Access Token & Team ID]
    
    C --> E[Construct MCP JSON Schema]
    D --> E
    
    E --> F{Check Local Schema}
    F -->|Exists| G[Merge with existing mcp_config.json]
    F -->|Does Not Exist| H[Create .gemini/antigravity directories]
    
    H --> I[Write new mcp_config.json]
    G --> I
    
    I --> J[Success: Prompt user to restart Antigravity]
```

## Core Components
1. **Input Interface (`prompts` library)**: Gathers necessary credential payloads synchronously while masking sensitive data.
2. **Configuration Manager (`fs`/`path`/`os`)**: Determines the absolute path to the user's home directory across different operating systems, reads existing JSON states to prevent data loss, and safely mutates the configuration tree.
3. **Payload Transformers**: Normalizes the gathered inputs into the executable arrays expected by the MCP standard (`command`, `args`, `env`).

## Technical Stack
- **Runtime**: Node.js (CommonJS format for maximum compatibility)
- **Dependencies**: `prompts` (v2.4.2)
- **Target OS**: Cross-platform (macOS, Linux, Windows via Node's `os` and `path` abstraction)
