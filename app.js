const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

/*
BONUS:
Custom Middleware
Logs every request
*/
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

/*
JSON Parsing Middleware
*/
app.use(express.json());

/*
Serve Static HTML Page
*/
app.use(express.static(path.join(__dirname, "public")));

/*
GET /
*/
app.get("/api", (req, res) => {
    res.send("My Week 2 API!");
});

/*
POST /user
*/
app.post("/user", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    res.json({
        message: `Hello, ${name}!`
    });
});

/*
GET /user/:id
*/
app.get("/user/:id", (req, res) => {

    const id = req.params.id;

    res.send(`User ${id} profile`);
});

/*
404 Handler
*/
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});