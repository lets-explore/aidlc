const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { URL } = require('node:url');

const publicDirectory = path.resolve(__dirname, 'public');
const port = Number(process.env.PORT) || 3000;

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function sendJson(response, statusCode, body, headOnly = false) {
  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  });
  response.end(headOnly ? undefined : JSON.stringify(body));
}

function handleApi(request, response, pathname) {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, { Allow: 'GET, HEAD, OPTIONS' });
    response.end();
    return;
  }

  const headOnly = request.method === 'HEAD';
  if (request.method !== 'GET' && !headOnly) {
    sendJson(response, 405, { ok: false, error: 'This deployment only supports read-only API requests.' });
    return;
  }

  if (pathname === '/api/ping') {
    sendJson(response, 200, { ok: true, profile: 'godaddy-limited' }, headOnly);
    return;
  }

  if (pathname === '/api/current-user') {
    sendJson(response, 200, {
      ok: true,
      userName: 'hosted-user',
      fullName: 'Hosted User',
      initials: 'HU',
      domainName: 'godaddy-hosted'
    }, headOnly);
    return;
  }

  if (pathname === '/api/deployment-profile') {
    sendJson(response, 200, {
      ok: true,
      profile: 'godaddy-limited',
      supportedFeatures: ['static-ui', 'health', 'current-user', 'deployment-profile'],
      unavailableFeatures: [
        'workflow-execution',
        'agent-commands',
        'repository-operations',
        'onboarding-installs',
        'settings-and-security-mutations',
        'token-usage-and-telemetry'
      ],
      unavailableMessage: 'This operation requires the full SPADD backend and is not enabled in this hosting profile.'
    }, headOnly);
    return;
  }

  sendJson(response, 501, {
    ok: false,
    error: 'This operation is not enabled in the GoDaddy limited-backend deployment.',
    profile: 'godaddy-limited'
  }, headOnly);
}

function serveStatic(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  const relativePath = decodedPath.replace(/^[/\\]+/, '');
  let filePath = path.resolve(publicDirectory, relativePath || 'index.html');
  const relativeToPublic = path.relative(publicDirectory, filePath);
  if (relativeToPublic.startsWith('..') || path.isAbsolute(relativeToPublic)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    if (path.extname(relativePath)) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    filePath = path.join(publicDirectory, 'index.html');
  }

  if (!fs.existsSync(filePath)) {
    response.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('UI bundle is not prepared.');
    return;
  }

  response.writeHead(200, {
    'Cache-Control': path.basename(filePath) === 'index.html' ? 'no-cache' : 'public, max-age=3600',
    'Content-Type': contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer((request, response) => {
  let requestUrl;
  try {
    requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  } catch {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  if (requestUrl.pathname === '/api' || requestUrl.pathname.startsWith('/api/')) {
    handleApi(request, response, requestUrl.pathname);
    return;
  }

  serveStatic(request, response, requestUrl.pathname);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`SPADD GoDaddy limited profile listening on port ${port}`);
});