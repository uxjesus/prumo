import http.server,os
os.chdir(''+os.path.dirname(os.path.abspath(__file__))+'')
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        p=self.path.split('?')[0]
        if p in('/lista','/ficha','/home'): self.path='/index.html'
        return super().do_GET()
    def log_message(self,*a): pass
http.server.ThreadingHTTPServer(('',8766),H).serve_forever()
