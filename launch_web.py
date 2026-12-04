"""Start a local HTTP server for GambleSpaß Web Edition (standard library only)."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

ROOT = Path(__file__).resolve().parent

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        # Keep the console readable while the local game is running.
        pass

handler = partial(QuietHandler, directory=str(ROOT))
server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
server.daemon_threads = True
host, port = server.server_address
url = f"http://{host}:{port}/index.html"
print("GambleSpaß Web Edition v16 — Real Art & Jonas Cutscene")
print("Web Edition v16 · Kein Pygame erforderlich.")
print(f"Lokaler Server: {url}")
print("Dieses Fenster offen lassen. Mit STRG+C wird das Spiel beendet.")
webbrowser.open(url)
try:
    server.serve_forever(poll_interval=0.25)
except KeyboardInterrupt:
    print("\nGambleSpaß beendet.")
finally:
    server.server_close()
