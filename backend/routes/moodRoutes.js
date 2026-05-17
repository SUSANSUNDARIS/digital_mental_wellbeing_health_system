const express = require("express");
const router = express.Router();

const { addMood, getMoods } = require("../controllers/moodController");
const authMiddleware = require("../middleware/authMiddleware"); // import your middleware

// Routes with authentication
router.post("/add", authMiddleware, addMood); // POST /api/mood/add
router.get("/", authMiddleware, getMoods);    // GET /api/mood/

module.exports = router;