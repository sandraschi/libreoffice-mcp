# Development

## Setup

```powershell
just install
```

## Commands

| Recipe | Action |
|--------|--------|
| `just` | Recipe dashboard |
| `just webapp` | Full stack |
| `just backend` | API only :10981 |
| `just mcp` | Stdio MCP |
| `just lint` | Ruff + Biome |
| `just fix` | Auto-fix |
| `just test` | pytest |
| `just e2e` | Playwright |

## Build the release files

```powershell
uv sync --extra dev
just build-native   # native\build.ps1 -> dist\libreoffice-mcp-<version>-setup.exe
just mcpb-pack      # dist\libreoffice-mcp-v<version>.mcpb (needs mcp-central-docs next to this repo)
just cua-nsis-test  # installs, clicks through and removes the installer that was just built
```

The installed app uses port **11336**, defined once in `native/src/backend.rs` (`BACKEND_PORT`).
`native/build.ps1` builds the webapp with `VITE_API_BASE` set to it.

## Layout

```
src/libreoffice_mcp/   Python MCP + FastAPI (formats, storage, watch, pdf_ops, …)
webapp/                Vite React SOTA dashboard (Upload, Tests, agentic Chat)
tests/                 pytest (TestClient + optional live soffice)
docs/                  User/dev docs (INSTALL.md at repo root)
native/                Tauri 2 desktop wrapper (bundles Python, not LibreOffice)
```

## Code quality

- Python: **ruff** (`pyproject.toml`)
- Webapp: **Biome** (`webapp/biome.json`)

## Adding templates

Place `.odt` files in `templates_dir` or extend `ensure_builtin_templates()` in `templates.py`.
