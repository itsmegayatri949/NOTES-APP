const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const sanitizeHtml = require('sanitize-html');// Create a note
router.post('/', async (req, res) => 
    {
const { title, content, tags } = req.body;
if (!title) return res.status(400).json({ message: 'Title is required' });// sanitize content to allow only safe HTML elements
const cleanContent = sanitizeHtml(content || '', {
allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
allowedAttributes: {
a: ['href', 'name', 'target'],
img: ['src', 'alt'],
'*': ['style'],
},
});
const note = await Note.create({ title, content: cleanContent, tags: tags || [] });
res.status(201).json(note);
});
// Get notes (with search & pagination)
// query params: q (text search on title/content), tag, page, limit
router.get('/', async (req, res) => {
const { q, tag, page = 1, limit = 10, sort = 'updatedAt' } = req.query;
const filters = {};


if (q) {
// text search on title and content (simple regex search)
const re = new RegExp(q, 'i');
filters.$or = [{ title: re }, { content: re }];
}
if (tag) filters.tags = tag;
const skip = (Math.max(1, Number(page)) - 1) * Number(limit);
const total = await Note.countDocuments(filters);
const notes = await Note.find(filters)
.sort({ [sort]: -1 })
.skip(skip)
.limit(Number(limit));


res.json({ notes, page: Number(page), limit: Number(limit), total });
});
// Get single note
router.get('/:id', async (req, res) => {
const note = await Note.findById(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found' });
res.json(note);
});
// Update note
router.put('/:id', async (req, res) => {
const { title, content, tags } = req.body;
const cleanContent = sanitizeHtml(content || '', {
allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
allowedAttributes: {
a: ['href', 'name', 'target'],
img: ['src', 'alt'],
'*': ['style'],
},
});
const note = await Note.findByIdAndUpdate(
req.params.id,
{ title, content: cleanContent, tags: tags || [] },
{ new: true }
);
if (!note) return res.status(404).json({ message: 'Note not found' });
res.json(note);
});


// Delete note
router.delete('/:id', async (req, res) => {
const note = await Note.findByIdAndDelete(req.params.id);
if (!note) return res.status(404).json({ message: 'Note not found' });
res.json({ message: 'Deleted' });
});


module.exports = router;