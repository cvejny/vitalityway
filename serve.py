#!/usr/bin/env python3
"""Jednoduchý lokální server pro Vitality Way.

- Posílá hlavičky 'no-cache', aby prohlížeč vždy načetl aktuální soubory.
- Naslouchá na IPv4 i IPv6 (127.0.0.1 i ::1), takže 'localhost' funguje vždy.

Spuštění:  python3 serve.py
Pak otevři: http://localhost:4321
"""
import http.server
import socket
import socketserver

PORT = 4321


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


class DualStackServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    address_family = socket.AF_INET6

    def server_bind(self):
        # přijímat i IPv4 spojení na IPv6 socketu
        try:
            self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        except (AttributeError, OSError):
            pass
        super().server_bind()


with DualStackServer(("::", PORT), NoCacheHandler) as httpd:
    print(f"Vitality Way běží na http://localhost:{PORT}  (Ctrl+C ukončí)")
    httpd.serve_forever()
