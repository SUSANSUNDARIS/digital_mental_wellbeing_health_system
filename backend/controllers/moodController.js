const Mood = require("../models/Mood");

// Add a mood
exports.addMood = async (req, res) => {
  try {
    const { student, mood, notes } = req.body; // <-- use 'student', not userId

    if (!student || !mood) {
      return res.status(400).json({ message: "student and mood are required" });
    }

    const newMood = new Mood({
      student,
      mood,
      notes // optional
    });

    await newMood.save();

    res.json({ message: "Mood added successfully", mood: newMood });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all moods for the logged-in student
exports.getMoods = async (req, res) => {
  try {
    const moods = await Mood.find({ student: req.user.id }).sort({ date: -1 });
    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};