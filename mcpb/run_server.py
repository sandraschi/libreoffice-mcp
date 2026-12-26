"""Starts the bundled server over stdio for Claude Desktop."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "src"))

from libreoffice_mcp.server import main

if __name__ == "__main__":
    sys.argv = [sys.argv[0], "--stdio"]
    main()
