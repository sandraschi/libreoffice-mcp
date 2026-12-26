# Build log

## 0.3.1 - 2026-12-26

The first installer did not start in Windows Sandbox: the window needed VCRUNTIME140.dll (fleet BUG-139).
Fixed with `native/.cargo/config.toml`; `build.ps1` checks the exe.

Built with `native/build.ps1` (installer) and `scripts/mcpb-pack.ps1` (Claude Desktop bundle).

| Problem | Fix |
|---------|-----|
| Shell, webapp and test config used the dev port 10981 | Own port 11336 in `backend.rs`; `build.ps1` reads it from there, bakes it into the webapp and compares the test config |
| `build.ps1` tested the undefined `$envSrc`, so the installer got an empty `.env.example`; a stray `} -ForegroundColor Green` followed | `.env.example` is copied, a missing file stops the build |
| The check of the packaged backend only looked whether it was still running after 5 seconds, on the dev port, and left the server process behind | Free port, `/health` and `/api/capabilities` must answer, `taskkill /F /T` afterwards |
| `build.ps1` rewrote a file of the installed fastmcp package. With uv's hard links that also changes the shared uv cache | Removed; the package metadata is in the frozen backend, so it is not needed |
| The shell started the backend without `CREATE_NO_WINDOW` | Added, output goes to `backend-spawn.log` |
| Bundle: `${PWD}` is not replaced by Claude Desktop, and no packages were declared | `mcpb/pyproject.toml` + `mcpb/run_server.py`, `${__dirname}` |
| `just pack` needed an argument by mistake | It now runs `mcpb-pack` |
| The installer test needs `/api/v1/request-log` | Added |
