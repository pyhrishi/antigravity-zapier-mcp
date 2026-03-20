# Antigravity MCP Configurator

A simple, interactive CLI tool to configure the Zapier and Figma Model Context Protocol (MCP) servers for Antigravity.

This tool automatically locates your Antigravity configuration file (`mcp_config.json`) and safely injects the necessary properties to connect to your personal Zapier backend and your Figma workspace.

## Prerequisites
- **Node.js**: Ensure you have Node.js installed on your machine.
- **Antigravity**: The tool expects the `.gemini/antigravity` configuration folder to exist in your home directory.

## How to use

### For Zapier
1. Go to [mcp.zapier.com](https://mcp.zapier.com) and create or view your Zapier MCP Server.
2. Under the "Clients" section, copy your personal **Zapier MCP URL**. It should look similar to `https://mcp.zapier.com/api/v1/connect?token=YOUR_TOKEN`.

### For Figma
1. Get your **Figma Personal Access Token** from your Figma account settings.
2. (Optional) Get your **Figma Team ID** from the URL of your team page in Figma.

### Installation
1. Open your terminal and run this package without installing it globally:

```bash
npx antigravity-zapier-mcp
```

2. Answer the prompts and paste your URLs/tokens when asked.
3. Restart Antigravity to load your new tools!

## How it works
Behind the scenes, the script edits `~/.gemini/antigravity/mcp_config.json` and updates the servers safely without you having to manually configure `npx` commands or set environment variables.

## License
MIT License
