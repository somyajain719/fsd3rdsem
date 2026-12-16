
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const PORT = 3000;

// Home route
app.get("/", (req, res) => {
    const filePath = path.join(__dirname, "views", "home.html");

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Home page");
        }

        res.send(data);
    });
});

// About route
app.get("/about", (req, res) => {
    const filePath = path.join(__dirname, "views", "about.html");

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading About page");
        }

        res.send(data);
    });
});

// Contact route
app.get("/contact", (req, res) => {
    const filePath = path.join(__dirname, "views", "contact.html");

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Contact page");
        }

        res.send(data);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
