const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = parsedUrl.pathname;

  if (req.method === 'POST' && pathname === '/api/rassegnastampa') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const formData = new URLSearchParams(body);
      const titolo = (formData.get('titolo') || '').trim();
      const data = (formData.get('data') || '').trim();
      const contenuto = (formData.get('contenuto') || '').trim();
      const link = (formData.get('link') || '').trim();

      if (!titolo || !data || !contenuto) {
        res.writeHead(302, { Location: '/pages/rassegnastampa.php?error=missing_fields' });
        res.end();
        return;
      }

      const notiziePath = path.join(__dirname, 'pages', 'notizie.json');
      let notizie = [];

      if (fs.existsSync(notiziePath)) {
        try {
          const rawNotizie = fs.readFileSync(notiziePath, 'utf8');
          const parsed = JSON.parse(rawNotizie);
          if (Array.isArray(parsed)) {
            notizie = parsed;
          }
        } catch (error) {
          notizie = [];
        }
      }

      notizie.push({ titolo, data, contenuto, link });

      fs.writeFile(notiziePath, JSON.stringify(notizie, null, 2), 'utf8', err => {
        if (err) {
          res.writeHead(302, { Location: '/pages/rassegnastampa.php?error=write_failed' });
          res.end();
          return;
        }

        res.writeHead(302, { Location: '/pages/rassegnastampa.html?saved=1' });
        res.end();
      });
    });

    return;
  }

  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);
  
  const ext = path.extname(filePath);
  let contentType = 'text/html';
  
  switch(ext) {
    case '.js':
      contentType = 'application/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
    case '.gif':
      contentType = 'image/gif';
      break;
    case '.svg':
      contentType = 'image/svg+xml';
      break;
  }
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'});
      res.end('<h1>404 - File Not Found</h1>');
      return;
    }
    
    res.writeHead(200, {'Content-Type': contentType});
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}/`);
});
