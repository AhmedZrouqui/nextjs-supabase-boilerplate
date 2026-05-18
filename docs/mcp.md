# MCP

This boilerplate includes project-level Stripe MCP configuration for Cursor and VS Code.

## Stripe

- Cursor: `.cursor/mcp.json`
- VS Code: `.vscode/mcp.json`
- Claude Code: `.mcp.json`
- Server URL: `https://mcp.stripe.com`

The configured Stripe MCP uses the hosted Stripe server and OAuth. Do not commit Stripe secret keys or restricted keys into MCP config files.

## Setup

1. Open the project in Cursor or VS Code.
2. Open the editor's MCP or tools settings.
3. Start or enable the `stripe` MCP server.
4. Complete the Stripe OAuth authorization flow when prompted.
5. In the Stripe Dashboard, manage access from user settings and MCP access settings.

Use sandbox mode while developing billing features. Keep human confirmation enabled for tools that can create, update, refund, or cancel Stripe resources.

## Claude Code

Claude Code can use the committed project-scoped `.mcp.json`. It may ask for approval before using project-scoped MCP servers.

You can also add the server explicitly:

```bash
claude mcp add --transport http stripe --scope project https://mcp.stripe.com
```

Run `/mcp` inside Claude Code to complete Stripe OAuth.
