
const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Welcome to NEXORA_AI!");
});

app.get("/status", (req, res) => {
    res.json({
        project: "NEXORA_AI",
        status: "Running successfully",
        version: "1.0.0"
    });
});

app.listen(PORT, () => {
    console.log(`NEXORA_AI server running at http://localhost:${PORT}`);
});
