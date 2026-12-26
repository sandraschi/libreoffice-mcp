#!/usr/bin/env pwsh
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

Write-Host "=== libreoffice-mcp sidecar build ===" -ForegroundColor Cyan

Push-Location $Root
try {
    # Project venv, not `uv run pyinstaller`: that can pick the global tool.
    $pyiExe = "$Root\.venv\Scripts\pyinstaller.exe"
    if (-not (Test-Path $pyiExe)) { throw "No $pyiExe - run: uv sync --extra dev" }

    Remove-Item -Recurse -Force "$Root\build\libreoffice-mcp-backend" -ErrorAction SilentlyContinue
    Remove-Item -Force "$Root\dist\libreoffice-mcp-backend.exe" -ErrorAction SilentlyContinue

    Write-Host "-> Running PyInstaller..." -ForegroundColor Yellow
    & $pyiExe libreoffice-mcp-backend.spec --clean --noconfirm
    if ($LASTEXITCODE -ne 0) { throw "PyInstaller failed (exit $LASTEXITCODE)" }

    $triple = "x86_64-pc-windows-msvc"
    $src = "$Root\dist\libreoffice-mcp-backend.exe"
    $dstDir = "$Root\native\binaries"
    $dst = "$dstDir\libreoffice-mcp-backend-$triple.exe"

    if (-not (Test-Path $src)) { throw "Build output not found: $src" }

    New-Item -ItemType Directory -Path $dstDir -Force | Out-Null
    Copy-Item $src $dst -Force

    $sizeMB = [math]::Round((Get-Item $dst).Length / 1MB, 1)
    Write-Host "=== Sidecar ready ===" -ForegroundColor Green
    Write-Host "  $dst ($sizeMB MB)" -ForegroundColor Cyan
} finally {
    Pop-Location
}
