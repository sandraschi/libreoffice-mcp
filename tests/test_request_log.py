"""Request log for the installer test, and settings of the installed app."""

from __future__ import annotations

import sys

from fastapi.testclient import TestClient

from libreoffice_mcp import config, env_utils
from libreoffice_mcp.server import build_app


def test_request_log_counts_requests_without_query_or_health() -> None:
    client = TestClient(build_app())
    client.get("/health")
    client.get("/api/help?secret=abc")
    client.get("/api/v1/request-log")
    data = client.get("/api/v1/request-log").json()
    assert data == {
        "count": 1,
        "requests": [{"method": "GET", "path": "/api/help", "status": 200}],
    }


def test_installed_app_keeps_settings_outside_the_unpacked_files(tmp_path, monkeypatch) -> None:
    monkeypatch.setenv("LOCALAPPDATA", str(tmp_path))
    monkeypatch.setattr(sys, "frozen", True, raising=False)
    assert env_utils.repo_env_path() == tmp_path / "ai.fleet.libreoffice-mcp" / ".env"


def test_reload_updates_the_shared_settings_object(monkeypatch) -> None:
    shared = config.settings
    before = shared.ollama_model
    monkeypatch.setenv("LIBREOFFICE_MCP_OLLAMA_MODEL", "test-model")
    try:
        assert config.reload_settings() is shared
        assert shared.ollama_model == "test-model"
    finally:
        monkeypatch.undo()
        config.reload_settings()
    assert shared.ollama_model == before
