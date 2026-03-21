# Product Requirements Document (PRD): Antigravity Zapier & Figma MCP Configurator

## Executive Summary

The **Antigravity Zapier & Figma MCP Configurator** is a developer experience (DX) CLI tool designed to eliminate manual configuration friction when connecting Model Context Protocol (MCP) servers to the Google Deepmind Antigravity engine. By providing an interactive, prompt-driven interface, it ensures structured and error-free injection of authentication tokens and endpoint URLs into the local environment.

## User Personas

1. **The AI Assistant Power User**: Wants to connect external APIs (like Zapier for automations or Figma for design context) to their Antigravity setup but isn't familiar with the internal configuration schema.
2. **The Workflow Automator**: Frequently spins up new environments or updates credentials and needs a fast, reliable way to configure dependencies without manually editing JSON files.

## Epics & User Stories

### Epic 1: Interactive Configuration

- **As a user**, I want to be prompted for my Zapier MCP endpoint URL so that I don't have to look up the expected JSON format.
- **As a user**, I want to securely paste my Figma Personal Access Token and Team ID so that the tool can configure the Figma MCP server natively.

### Epic 2: Safe Credential Management

- **As a system**, I need to read the existing `mcp_config.json` file safely to avoid overwriting previously configured servers.
- **As a system**, I need to create the `.gemini/antigravity` directory if it does not already exist, ensuring the environment is perfectly seeded.

## Requirements & Acceptance Criteria

### Functional Requirements

- **FR1**: The CLI must execute seamlessly via `npx` without requiring a global installation footprint.
- **FR2**: The application must parse user input and map it accurately to the expected Antigravity schema formats (`npx -y mcp-remote <URL>` and `npx -y @figma/mcp`).
- **FR3**: The tool must retain any pre-existing configuration keys inside `mcp_config.json` that are unrelated to `zapier` or `figma`.

### Non-Functional Requirements

- **Usability**: Interactive CLI flow utilizing `prompts` for clear step-by-step onboarding.
- **Security**: The Figma Personal Access Token prompt must mask input to prevent shoulder-surfing credential leaks.
- **Reliability**: File system operations must be wrapped in `try/catch` blocks with graceful error handling and clear exit codes.

## Future Roadmap (V2 Scope)

- Validation of the Zapier endpoint URL structure.
- Verification checks to ensure the Antigravity engine is correctly rebooted or actively polling for changes.
- Expansion to incorporate additional specialized MCP servers like GitHub or Notion.
