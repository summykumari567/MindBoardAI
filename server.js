const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("MindBoardAI Engine Running");
});

app.post("/move", (req, res) => {

    const { board } = req.body;

    // AI logic placeholder
    const aiMove = {
        row: 1,
        col: 2
    };

    res.json({
        success: true,
        move: aiMove,
        explanation: "AI controls center for strategic advantage."
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});