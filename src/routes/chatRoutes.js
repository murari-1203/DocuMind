const express = require("express");
const router = express.Router();

const {
    askQuestion,
    getHistory
} = require("../controllers/chatController");

router.post("/", askQuestion);

router.get("/history", getHistory);

module.exports = router;