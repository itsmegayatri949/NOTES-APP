const mongoose = require('mongoose');


const NoteSchema = new mongoose.Schema(
{
title: { type: String, required: true, trim: true },
content: { type: String, default: '' }, // will store HTML from Quill
tags: [{ type: String }],
},
{ timestamps: true }
);


module.exports = mongoose.model('Note', NoteSchema);