const express = require("express");
const Note = require("../models/Note");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create Note
router.post("/", protect, async (req, res) => {
    const note = await Note.create({
        title: req.body.title,
        content: req.body.content,
        user: req.user
    });

    res.status(201).json(note);
});

// Get All Notes
router.get("/", protect, async (req, res) => {
    const notes = await Note.find({ user: req.user });

    res.json(notes);
});

// Update Note
router.put("/:id", protect, async (req, res) => {

    const note = await Note.findOne({
        _id: req.params.id,
        user: req.user
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;

    await note.save();

    res.json(note);
});

// Delete Note
router.delete("/:id", protect, async (req, res) => {

    const note = await Note.findOne({
        _id: req.params.id,
        user: req.user
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    await note.deleteOne();

    res.json({
        message: "Note deleted"
    });
});

module.exports = router;