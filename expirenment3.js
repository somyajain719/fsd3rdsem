
// Import HTTP module
const http = require("http");

// Create HTTP server
const server = http.createServer((req, res) => {

    // Set status code
    res.statusCode = 200;

    // Set response headers
    res.setHeader("Content-Type", "text/plain");

    // Send response
    res.end("Hello World");

});

// Define port number
const PORT = 3000;

// Start server
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
