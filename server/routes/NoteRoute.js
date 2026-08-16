const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const ApiError = require('../middleware/ApiError');
const asyncHandler = require('../middleware/asyncHandler');

// CREATE — POST /api/tasks
router.post('/', asyncHandler(async (req, res) => {
    const { title, description, isCompleted, dueDate } = req.body;

    if (!title || !title.trim()) {
        throw new ApiError(400, 'Title is required');
    }

    const note = await Note.create({ title, description, isCompleted, dueDate });
    res.status(201).json(note);
}));

// READ ALL — GET /api/tasks  (supports ?completed=true / ?completed=false)
router.get('/', asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.completed !== undefined) {
        filter.isCompleted = req.query.completed === 'true';
    }

    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.status(200).json(notes);
}));

// READ INDIVIDUAL — GET /api/tasks/:id
router.get('/:id', asyncHandler(async (req, res) => {
    const note = await Note.findById(req.params.id);
    if (!note) {
        throw new ApiError(404, 'Task not found');
    }
    res.status(200).json(note);
}));

// UPDATE — PUT /api/tasks/:id  (also supports PATCH for partial updates)
router.put('/:id', asyncHandler(async (req, res) => {
    const updatedNote = await Note.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true, runValidators: true, context: 'query' }
    );

    if (!updatedNote) {
        throw new ApiError(404, 'Task not found');
    }
    res.status(200).json(updatedNote);
}));

router.patch('/:id', asyncHandler(async (req, res) => {
    const updatedNote = await Note.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true, runValidators: true, context: 'query' }
    );

    if (!updatedNote) {
        throw new ApiError(404, 'Task not found');
    }
    res.status(200).json(updatedNote);
}));

// DELETE — DELETE /api/tasks/:id
router.delete('/:id', asyncHandler(async (req, res) => {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
        throw new ApiError(404, 'Task not found');
    }
    res.status(200).json({ message: 'Task deleted successfully' });
}));

module.exports = router;