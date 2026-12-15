# libreoffice-mcp Agent Context

Headless LibreOffice MCP — convert, ODT merge, batch pack, extension bridge (:8765).

## Quick ref

```powershell
just              # recipe dashboard
just install      # uv sync + webapp deps
just webapp       # backend :10981 + frontend :10983
just test         # pytest
just lint         # ruff + biome
```

## Ports

| Service | Port |
|---------|------|
| Backend (HTTP `/mcp` + REST) | 10981 |
| Frontend (Vite SOTA webapp) | 10983 |
| Extension bridge (WriterAgent / mcp-libre) | 8765 |

## Architecture

FastMCP 3.3 portmanteau `libreoffice(operation=…)` + `libreoffice_agentic_workflow` (sampling) + prefabs + skills + FastAPI REST + Vite/React dashboard.
Coworker flows (fleet-agent-mcp) use bundled ODT templates for PDF/board/artifact packs.

## Standards

Fleet bar: `INSTALL.md`, `llms.txt`, `llms-full.txt`, `glama.json`, `manifest.json`, `.mcpbignore`, `justfile`, ruff, biome.
FastMCP 3.3: sampling (LIBREOFFICE_MCP_SAMPLING_*), agentic workflow, `@mcp.prompt`, SkillsDirectoryProvider, Prefab apps.
Webapp SOTA: Apps Hub, Chat, Settings, Skills, Logs, API Docs, Simple Actions, Workflows, Tools, Help.


## Fleet rules: line endings and branches

- Line endings are LF only (UTF-8, no BOM); only `.bat` and `.cmd` keep CRLF. The repo's
  `.gitattributes` (`* text=auto eol=lf`) and `.editorconfig` enforce this; do not remove or
  loosen them. If a tool wrote CRLF, convert your own files back to LF before committing, and
  never commit a whole-file line-ending diff.
- One trunk: work on the default branch. Do not leave `agent/*`, feature or WIP branches behind.
  If a risky change needs isolation, use a short-lived branch or worktree, rebase it onto the
  trunk, merge it and delete it before you finish.
- Before pushing, `git fetch` and rebase onto the remote trunk. Never force-push the trunk.
- Full rules: `mcp-central-docs/templates/agent_kit/AGENTS.md` and
  `mcp-central-docs/standards/GIT_AND_GITHUB.md`.
