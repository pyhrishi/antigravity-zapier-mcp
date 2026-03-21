# 🚀 Antigravity Zapier & Figma MCP Utility

<p align="center">
  <a href="https://www.npmjs.com/package/antigravity-zapier-mcp"><img src="https://img.shields.io/npm/v/antigravity-zapier-mcp.svg?style=for-the-badge&color=blue" alt="npm package" /></a>
  <img src="https://img.shields.io/github/actions/workflow/status/pyhrishi/antigravity-zapier-mcp/ci.yml?branch=main&style=for-the-badge" alt="build status" />
  <img src="https://img.shields.io/npm/l/antigravity-zapier-mcp.svg?style=for-the-badge&color=green" alt="license" />
</p>

> A zero-friction interactive CLI and parsing utility to natively integrate Zapier and Figma into the Google Deepmind Antigravity engine.

---

## 📖 Table of Contents

- [🌟 Bridging the Antigravity Gap](#-bridging-the-antigravity-gap)
- [🛠 Core Functions & Architecture](#-core-functions--architecture)
- [🚀 Quick Start](#-quick-start)
    - [1. Configuration Injector](#1-configuration-injector)
    - [2. Figma Context Distiller](#2-figma-context-distiller)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌟 Bridging the Antigravity Gap

Antigravity is a revolutionary AI assistant framework, but out-of-the-box it lacks frictionless native connectivity to external **Execution** (Zapier) and **Context** (Figma) Model Context Protocol (MCP) ecosystems.

Historically, developers had to:

1. Locate hidden configuration schemas (`~/.gemini/antigravity/mcp_config.json`).
2. Manually map complicated environment variables.
3. Parse incredibly dense JSON outputs from Figma design spaces to prevent context window overflow.

**This project exists to close that exact gap.** You get a one-command CLI that injects secure configs, plus an ultra-fast parsing utility to distill Figma schemas into clean AI context.

---

## 🛠 Core Functions & Architecture

### 1️⃣ The Configuration Injector (`index.js`)

An interactive installation binary that cleanly hydrates your Antigravity schema:

- **Cross-Platform Pathing**: Reliably targets `mcp_config.json` whether you are on Windows, macOS, or Linux.
- **Non-Destructive AST Merging**: Your existing MCP connections (like GitHub or Notion) are perfectly safe. The merging engine surgically injects `npx mcp-remote` (Zapier) and `@figma/mcp` arguments without resetting your environment.

### 2️⃣ The Context Distiller (`parse-figma-mcp`)

Figma returns massive, deeply nested Node trees that drown AI tokens. This CLI utility filters out the noise:

- **Targeted DFS Extraction**: Uses highly optimized depth-first search to traverse document trees, isolating specific components by their Figma Node ID.
- **Structural Mapping**: Distills raw Canvas data into a lightweight `.txt` outline—preserving only explicit text data (`node.characters`) and frame architecture—that the Antigravity engine natively comprehends.

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- Google Deepmind [Antigravity Engine](https://github.com/google/antigravity)

### 1. Configuration Injector

Zero installation required. Run it directly anywhere via `npx`:

```bash
npx antigravity-zapier-mcp
```

_You will be interactively prompted for your **Zapier MCP URL** and your **Figma Personal Access Token**._

### 2. Figma Context Distiller

Use the bundled parser to clean raw Figma JSON outputs into lightweight `figma_details.txt` documents.

```bash
# Pass the input JSON, desired output TXT, and the optional target Figma Node ID.
npx parse-figma-mcp raw-output.json cleaned-context.txt 5298:14131
```

---

## 🤝 Contributing

Interested in adding more standardized MCP configurations (e.g., GitHub, Google Drive)?

1. Read our [Contribution Guidelines](CONTRIBUTING.md).
2. Check out our internal [Architecture Diagram](ARCHITECTURE.md) flow.

## 📄 License

This project is open-sourced software licensed under the [MIT license](LICENSE).
