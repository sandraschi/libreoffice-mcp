# libreoffice-mcp — MCPB bundle root

This directory is the pack root for `mcpb pack` (Claude Desktop .mcpb).
LibreOffice Writer/Calc/Impress: convert, merge, batch, PDF merge, agentic workflows.

Needs [uv](https://docs.astral.sh/uv/) on the PATH: it installs the Python packages listed in
`pyproject.toml` the first time the bundle starts.

## Build

From repository root:
```powershell
just mcpb-pack
```
