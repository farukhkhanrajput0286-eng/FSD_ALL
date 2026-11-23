
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// Path of static HTML file
const htmlFile = path.join(__dirname, 'public', 'about.html');

// Common response headers
function sendResponse(res, statusCode, contentType, data) {
    res.writeHead(statusCode, {
        'Content-Type': contentType,
        'Cache-Control': 'no-store',
        'X-Powered-By': 'Node.js',
        'X-Server-Name': 'Farukh-Custom-Server'
    });

    res.end(data);
}

// Create HTTP server
const server = http.createServer((req, res) => {

    const url = new URL(req.url, 'http://localhost');
    const route = url.pathname;

    console.log(`${req.method} ${route}`);

    // ROUTE 1: Home - Plain Text
    if (req.method === 'GET' && route === '/') {

        sendResponse(
            res,
            200,
            'text/plain; charset=utf-8',
            'Welcome to Farukh Khan Node.js HTTP Server!'
        );
    }

    // ROUTE 2: About - Static HTML File
    else if (req.method === 'GET' && route === '/about') {

        fs.readFile(htmlFile, (err, data) => {

            if (err) {
                sendResponse(
                    res,
                    404,
                    'text/plain; charset=utf-8',
                    '404 - HTML File Not Found'
                );
                return;
            }

            sendResponse(
                res,
                200,
                'text/html; charset=utf-8',
                data
            );
        });
    }

    // ROUTE 3: Info - JSON Response
    else if (req.method === 'GET' && route === '/info') {

        const info = {
            serverName: 'Farukh Custom HTTP Server',
            technology: 'Node.js',
            port: PORT,
            requestMethod: req.method,
            requestedURL: req.url,
            userAgent: req.headers['user-agent'] || 'Unknown',
            clientIP: req.socket.remoteAddress,
            date: new Date().toLocaleString(),
            status: 'Running Successfully'
        };

        sendResponse(
            res,
            200,
            'application/json; charset=utf-8',
            JSON.stringify(info, null, 4)
        );
    }

    // ROUTE 4: Any other route or method - 404
    else {

        sendResponse(
            res,
            404,
            'text/plain; charset=utf-8',
            '404 - Page Not Found! The requested route does not exist.'
        );
    }

});

// Start the server
server.listen(PORT, () => {

    console.log('===================================');
    console.log('     NODE.JS HTTP SERVER STARTED');
    console.log('===================================');
    console.log(`Server URL: http://localhost:${PORT}`);
    console.log(`Port Number: ${PORT}`);
    console.log('Status: Running Successfully');
    console.log('===================================');

});
