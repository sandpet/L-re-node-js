const http = require('node:http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello Nigger\n');
});

const port = 3000;
server.listen(port, 'localhost', () => {

    console.log('Server running at http://localhost:${port}/');
})