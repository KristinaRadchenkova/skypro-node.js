const http = require('http');
const fs = require('fs');
const path = require('path');

const HOST = '127.0.0.1';
const PORT = 3003;
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

const send = (res, statusCode, body, contentType) => {
  res.writeHead(statusCode, contentType ? { 'Content-Type': contentType } : undefined);
  res.end(body);
};

const sendText = (res, statusCode, body) => {
  send(res, statusCode, body, 'text/plain; charset=utf-8');
};

const sendJson = (res, statusCode, body) => {
  send(res, statusCode, body, 'application/json; charset=utf-8');
};

const server = http.createServer((req, res) => {
  const { searchParams } = new URL(req.url, `http://${HOST}:${PORT}`);

  if (searchParams.has('hello')) {
    const name = searchParams.get('hello');

    if (!name) {
      sendText(res, 400, 'Enter a name');
      return;
    }

    sendText(res, 200, `Hello, ${name}.`);
    return;
  }

  if (searchParams.has('users')) {
    fs.readFile(USERS_FILE, 'utf-8', (error, data) => {
      if (error) {
        send(res, 500, '');
        return;
      }

      sendJson(res, 200, data);
    });
    return;
  }

  if ([...searchParams.keys()].length === 0) {
    sendText(res, 200, 'Hello, World!');
    return;
  }

  send(res, 500, '');
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен по адресу http://${HOST}:${PORT}`);
});
