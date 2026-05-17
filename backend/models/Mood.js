const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
    student: {  // rename from userId → student for clarity
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    mood: {
        type: String,
        enum: ["happy", "sad", "neutral", "stressed", "anxious"], // optional, for consistency
        required: true
    },
    notes: { // optional notes field for extra details
        type: String
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Mood", MoodSchema);