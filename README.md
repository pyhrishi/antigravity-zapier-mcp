# Antigravity Zapier & Figma MCP Utility

<p align="left">
  <a href="https://www.npmjs.com/package/antigravity-zapier-mcp"><img src="https://img.shields.io/npm/v/antigravity-zapier-mcp.svg" alt="npm package" /></a>
  <img src="https://img.shields.io/github/actions/workflow/status/pyhrishi/antigravity-zapier-mcp/ci.yml?branch=main" alt="build status" />
  <img src="https://img.shields.io/npm/l/antigravity-zapier-mcp.svg" alt="license" />
</p>

<!-- [![Loom Demo Video Placeholder](https://img.shields.io/badge/Loom-Demo_Video-blue?style=for-the-badge&logo=loom)](https://loom.com) -->

A streamlined, interactive developer experience (DX) tool and utility suite designed to bridge the gap between the Google Deepmind Antigravity engine and external Model Context Protocol (MCP) ecosystems like Zapier and Figma.

## 🌟 Bridging the Antigravity Gap

Antigravity is a revolutionary AI engine, but out-of-the-box it lacks a frictionless way to connect natively to highly sought-after execution and design contexts. To use Zapier (for automation) or Figma (for visual design context), a developer historically must manually locate deep configuration JSON schemas, understand their layouts, map variables, and figure out how to parse massive MCP output payloads.

**This project exists to close that specific gap.** It provides a zero-friction CLI to inject the required configuration securely, alongside specialized utility scripts to parse the highly complex outputs (like multi-layered Figma trees) into clean, AI-native context.

---

## 🛠 Core Functions & Code Logic

This repository provides specialized scripts that do the heavy lifting behind the scenes:

### 1. `index.js` (The Configuration Injector)

This is the primary CLI binary. It orchestrates the configuration flow:

- **`getAntigravityConfigPath()`**: Cross-platform system path resolution. It securely determines whether you are on macOS, Windows, or Linux, accurately locating the highly specific `~/.gemini/antigravity/mcp_config.json` hidden dependency.
- **`main()` / JSON Merging Engine**: Instead of blindly overwriting configuration files, this function carefully parses the existing JSON footprint. It securely prompts the user, hydrates the local `mcpServers` object, and automatically injects the executable Zapier (`mcp-remote`) and Figma (`@figma/mcp`) binaries, perfectly preserving any other prior external setups.

### 2. `parse_figma_final.js` (The Context Distiller)

Figma's MCP server returns extremely massive, deeply nested JSON representations of design files that can quickly overwhelm AI token context windows. This utility script distills that data:

- **`findNode(node, id)`**: A highly optimized, recursive depth-first search (DFS) algorithm. It traverses massive Figma document trees to pinpoint specific design components by their unique Node ID, ignoring all irrelevant design noise across the canvas.
- **`extractDetails(node, indent)`**: A structural metadata extractor. Once the target node is found, it recursively walks through all of its children, extracting the exact text contents (`node.characters`) and architectural component types (Frames, Groups, Text nodes). It formats this into a lightweight, token-efficient text outline (`figma_details.txt`) that the Antigravity engine can instantly comprehend.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Ensure Node.js is installed on your local machine.
- **Antigravity Engine**: A functioning installation of the base Google Deepmind Antigravity engine.

### Setup Zapier Authentication

1. Go to [mcp.zapier.com](https://mcp.zapier.com) and create/view your Zapier MCP Server.
2. Under "Clients", copy your **Zapier MCP URL** (`https://mcp.zapier.com/api/v1/connect?token=...`).

### Setup Figma Context

1. Generate your **Figma Personal Access Token** from your Figma account settings.
2. _(Optional)_ Determine your **Figma Team ID** from your team url.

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
