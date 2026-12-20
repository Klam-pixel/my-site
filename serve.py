#!/usr/bin/env python3
"""Serve the static site locally using Python's standard library."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory

from build import build




def main(directory):
    site = Path(directory) / "public"
    build(site)
    parser = argparse.ArgumentParser(description="Serve the site directory locally.")
    parser.add_argument("--host", default="127.0.0.1", help="interface to bind (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="port to serve on (default: 8000)")
    args = parser.parse_args()

    handler = partial(SimpleHTTPRequestHandler, directory=str(site))
    server = ThreadingHTTPServer((args.host, args.port), handler)

    print(f"Serving {site}")
    print(f"Open http://{args.host}:{args.port}/ (press Ctrl+C to stop)")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        main(directory)
