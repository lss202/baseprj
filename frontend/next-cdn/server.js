const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // SSR 예제: 동적 라우트 처리
        if (req.url.startsWith('/page/')) {
          const pageName = req.url.split('/page/')[1] || 'home';
          const html = generateSSRPage(pageName);
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(html, 'utf-8');
          return;
        }
        
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>', 'utf-8');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// SSR 페이지 생성 함수 (Next.js 스타일 데모)
function generateSSRPage(pageName) {
  const serverTime = new Date().toISOString();
  const title = pageName.charAt(0).toUpperCase() + pageName.slice(1);
  
  return `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Next CDN Basecode - ${title}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
        }
        nav {
            background: #000000;
            padding: 1rem;
        }
        nav a {
            color: white;
            text-decoration: none;
            margin-right: 1rem;
            padding: 0.5rem 1rem;
            display: inline-block;
            border-radius: 4px;
        }
        nav a:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        .container {
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h1 {
            color: #333;
            margin-bottom: 1rem;
        }
        p {
            line-height: 1.6;
            color: #666;
        }
        .server-info {
            background: #f0f0f0;
            padding: 10px;
            border-radius: 4px;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <nav>
        <a href="/">Home</a>
        <a href="/page/about">About</a>
    </nav>
    <div class="container">
        <h1>${title} 페이지</h1>
        <p>이것은 Next.js 스타일 SSR 개념 데모입니다.</p>
        <p>서버에서 HTML을 생성하여 클라이언트에 전달합니다.</p>
        <div class="server-info">
            <p><strong>서버 렌더링 시간:</strong> ${serverTime}</p>
            <p><strong>페이지 이름:</strong> ${pageName}</p>
        </div>
        <p style="margin-top: 20px;">이 페이지는 서버에서 동적으로 생성되었습니다 (SSR).</p>
    </div>
</body>
</html>`;
}

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`SSR 예제: http://localhost:${PORT}/page/home`);
  console.log(`SSR 예제: http://localhost:${PORT}/page/about`);
});

