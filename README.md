# Antigravity MCP Configurator

<!-- [![Loom Demo Video Placeholder](https://img.shields.io/badge/Loom-Demo_Video-blue?style=for-the-badge&logo=loom)](https://loom.com) -->

A streamlined, interactive developer experience (DX) tool to automatically configure Zapier and Figma Model Context Protocol (MCP) servers for the Google Deepmind Antigravity engine.

## 🌟 Vision
To completely eliminate configuration friction for developers extending their Antigravity AI assistants. Connecting powerful external integrations should take seconds, not require traversing hidden JSON schemas.

## 💡 Value Proposition
Manually configuring MCP servers involves finding the correct local directory, ensuring valid JSON formatting, and correctly mapping environment variables to executable arguments. This configurator handles the entire orchestration safely through an intuitive command-line interface, preserving existing configurations while injecting new ones securely.

## 🎯 Target Audience
- **AI Developers** testing new prompt automations through Zapier.
- **Product Designers & Engineers** providing their Antigravity assistant with direct read access to Figma workspaces.

## ⚠️ The Problem Statement
The local configuration for the Antigravity engine resides in `~/.gemini/antigravity/mcp_config.json`. Any typographic errors in this file can prevent the AI from establishing critical server connections. Developers need a robust abstraction layer to mutate this state without risk.

---

## Architecture Overview
The CLI tool uses a structured dual-pass logic:
1. **Interactive Data Collection**: Securely prompts the user for endpoints and tokens.
2. **Safe Schema Injection**: Locates the `~/.gemini/antigravity` path dynamically, parses existing JSON structures if present, and merges the new integration trees (`command`, `args`, `env`) before saving.

*For a detailed flowchart mapping, please review [ARCHITECTURE.md](./ARCHITECTURE.md).*

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Ensure Node.js is installed on your local machine.
- **Antigravity Engine**: A functioning installation of the base Google Deepmind Antigravity engine.

### Configuration Prerequisites
#### For Zapier Automation
1. Go to [mcp.zapier.com](https://mcp.zapier.com) and create/view your Zapier MCP Server.
2. Under "Clients", copy your **Zapier MCP URL** (`https://mcp.zapier.com/api/v1/connect?token=...`).

#### For Figma Context
1. Generate your **Figma Personal Access Token** from your Figma account settings.
2. *(Optional)* Determine your **Figma Team ID** from your team page URL.

### Installation & Execution
You do not need to install this package globally. Execute it directly via `npx`:

```bash
npx antigravity-zapier-mcp
```

1. Follow the interactive prompts to paste your URLs and tokens.
2. Restart the Antigravity engine to load the newly configured tools!

## 🤝 Contributing
Interested in adding more standardized MCP configurations (e.g., GitHub, Notion)? Please read our [CONTRIBUTING.md](./CONTRIBUTING.md) to get started.

## 📄 License
Released under the [MIT License](./LICENSE).
