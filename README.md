# 🚀 Antigravity Zapier & Figma MCP Utility

<p align="center">
  <a href="https://www.npmjs.com/package/antigravity-zapier-mcp">
    <img src="https://img.shields.io/npm/v/antigravity-zapier-mcp.svg?style=for-the-badge&color=8A2BE2" alt="npm version" />
  </a>
  <img src="https://img.shields.io/github/actions/workflow/status/pyhrishi/antigravity-zapier-mcp/ci.yml?branch=main&style=for-the-badge&color=00FF00" alt="build status" />
  <img src="https://img.shields.io/npm/l/antigravity-zapier-mcp.svg?style=for-the-badge&color=FF1493" alt="license" />
  <img src="https://img.shields.io/npm/dt/antigravity-zapier-mcp.svg?style=for-the-badge&color=FFA500" alt="downloads" />
</p>

> **A zero-friction, highly optimized interactive CLI and parsing utility to natively integrate Zapier and Figma into the Google Deepmind Antigravity engine.**

---

## 📖 Table of Contents

- [🌟 Bridging the Gap](#-bridging-the-gap)
- [✨ Key Features](#-key-features)
- [📁 Project Structure](#-project-structure)
- [🛠 Core Architecture](#-core-architecture)
- [🚀 Quick Start](#-quick-start)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌟 Bridging the Gap

Antigravity is a revolutionary AI assistant framework, but out-of-the-box it lacks frictionless native connectivity to external **Execution** (Zapier) and **Context** (Figma) Model Context Protocol (MCP) ecosystems.

Historically, developers had to:

1. 🔍 Locate hidden configuration schemas (`~/.gemini/antigravity/mcp_config.json`).
2. 🧩 Manually map complicated environment variables.
3. 📉 Parse incredibly dense JSON outputs from Figma design spaces to prevent context window overflow.

**This project exists to close that exact gap.** You get a one-command CLI that injects secure configs, plus an ultra-fast parsing utility to distill Figma schemas into clean, AI-ready context.

---

## ✨ Key Features

- **Interactive Install**: No more manual editing of deeply nested configuration files.
- **Cross-Platform Compatibility**: Works flawlessly on Windows, macOS, and Linux out of the box.
- **Safe Merging**: Intelligently updates your `mcp_config.json` without breaking existing user connections (e.g., GitHub, Notion).
- **Figma Node Distillation**: Extracts only what matters from Figma Nodes (text characters, architectural frame outlines) using a highly optimized Depth-First Search (DFS).
- **Zero-Dependency Core**: Designed to be extremely lightweight and fast.

---

## 📁 Project Structure

```text
📦 antigravity-zapier-mcp
 ┣ 📜 index.js                 # 🚀 Configuration Injector CLI entry point
 ┣ 📜 parse_figma_final.js     # 🎨 Figma Context Distiller core script
 ┣ 📜 package.json             # 📦 NPM package configuration & scripts
 ┣ 📜 ARCHITECTURE.md          # 🏗️ System design & architecture details
 ┣ 📜 CONTRIBUTING.md          # 🤝 Guidelines for contributing code
 ┣ 📜 PRD.md                   # 📋 Product Requirements Document
 ┗ 📜 README.md                # 📖 You are here!
```

---

## 🛠 Core Architecture

### 1️⃣ The Configuration Injector (`index.js`)

An interactive installation binary that cleanly hydrates your Antigravity schema:

- **Cross-Platform Pathing**: Reliably targets the elusive user `mcp_config.json` configuration file.
- **Non-Destructive AST Merging**: Your existing MCP connections are perfectly safe. The merging engine surgically injects `npx mcp-remote` (Zapier) and `@figma/mcp` arguments without wiping out your environment.

### 2️⃣ The Context Distiller (`parse-figma-mcp`)

Figma returns massive, deeply nested Node trees that quickly drown AI context token windows. This CLI utility filters out the noise:

- **Targeted DFS Extraction**: Uses highly optimized depth-first search to traverse document trees, isolating specific components by their precise Figma Node ID.
- **Structural Mapping**: Distills raw Canvas data into a lightweight `.txt` outline—preserving only explicit text data (`node.characters`) and frame architecture—that the Antigravity engine natively comprehends.

---

## 🚀 Quick Start

### 📋 Prerequisites

- **Node.js**: `v16.0.0` or higher is recommended. [Download here](https://nodejs.org/).
- **Antigravity Engine**: Google Deepmind [Antigravity](https://github.com/google/antigravity) setup.

### 1️⃣ Configuration Injector

Zero installation required! Simply run the executable directly anywhere via `npx`:

```bash
npx antigravity-zapier-mcp
```

> **Note**: _You will be interactively prompted for your **Zapier MCP URL** and your **Figma Personal Access Token**._

### 2️⃣ Figma Context Distiller

Use the bundled parser to clean raw Figma JSON outputs into extremely lightweight `figma_details.txt` documents.

```bash
# syntax: npx parse-figma-mcp <input.json> <output.txt> <target-node-id>
npx parse-figma-mcp raw-output.json cleaned-context.txt 5298:14131
```

---

## 🤝 Contributing

We welcome community contributions! Interested in adding more standardized MCP configurations (e.g., GitHub, Google Drive, Notion)?

1. Read our comprehensive [Contribution Guidelines](CONTRIBUTING.md).
2. Check out our internal [Architecture Diagram](ARCHITECTURE.md) flow for technical alignment.

---

## 📄 License

This project is open-source software licensed under the **[MIT License](LICENSE)**. Feel free to use, modify, and distribute as you see fit!
