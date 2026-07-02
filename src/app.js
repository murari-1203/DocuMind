const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const uploadRoutes = require("./routes/uploadRoutes.js");
const chatRoutes = require("./routes/chatRoutes.js");
const errorHandler = require("./middleware/errorHandler.js");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "RAG Chatbot API is running"
    });
});

app.use("/api/upload", uploadRoutes);
app.use("/api/chat", chatRoutes);

app.use(errorHandler);

module.exports = app;