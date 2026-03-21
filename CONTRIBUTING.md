# Contributing Guidelines

We welcome contributions to the Antigravity MCP Configurator. To maintain a functional and secure CLI experience, please adhere to the following workflow.

## Git Workflow

We use a standard Feature Branch Workflow.

1. **Fork** the repository.
2. **Create a branch** originating from `main` (e.g., `feature/add-github-mcp` or `bugfix/json-parsing-error`).
3. **Commit** your changes logically.
4. **Push** your branch to your forked repository.
5. Submit a **Pull Request (PR)** against the `main` branch.

## Development Setup

1. Clone your fork locally.
2. Run `npm install` to gather dependencies.
3. To test the CLI tool in your local environment, run:
    ```bash
    node index.js
    ```

## Pull Request Standards

- **Describe your changes**: What does this PR solve? Reference any related issues.
- **Backwards Compatibility**: Ensure that updates do not break the formatting of the `mcp_config.json` schema, as the Antigravity engine relies on strict parsing.
- **Error Handling**: Any new file system or I/O operations must include adequate `try/catch` checks.

By contributing to this repository, you agree that your contributions will be licensed under the MIT License.
