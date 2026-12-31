
const http = require('http');

const PORT = 3000;

// Create HTTP Server
const server = http.createServer((req, res) => {

    // Get request URL
    const url = req.url;

    // Custom Headers
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Powered-By', 'Node.js');

    // Route 1: Home Route
    if (req.method === 'GET' && url === '/') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        res.end('Welcome! Node.js HTTP Server is Running.');

    }

    // Route 2: About Route
    else if (req.method === 'GET' && url === '/about') {

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>About Page</title>
            </head>
            <body>
                <h1>About Us</h1>
                <p>This is a simple Node.js HTTP Server.</p>
                <p>Assignment 3 - Static File & Custom Header Server</p>
            </body>
            </html>
        `);

    }

    // Route 3: Info Route
    else if (req.method === 'GET' && url === '/info') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        const info = {
            server: 'Node.js HTTP Server',
            port: PORT,
            method: req.method,
            url: req.url,
            userAgent: req.headers['user-agent'],
            remoteAddress: req.socket.remoteAddress,
            timestamp: new Date().toISOString()
        };

        res.end(JSON.stringify(info, null, 2));

    }

    // Route 4: Handle Invalid Routes
    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 Not Found - The requested URL does not exist.');

    }

});

// Start Server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Port: ${PORT}`);
});
