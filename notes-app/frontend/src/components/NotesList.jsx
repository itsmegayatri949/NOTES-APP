import React from 'react'

export default function NotesList({
  notes = [],
  onSelect,
  selectedNoteId,
  onEdit,
  onDelete
}) {
  if (notes.length === 0) return <div className="muted">No notes yet.</div>

  return (
    <div className="notes-list">
      {notes.map(note => (
        <div
          key={note.id}
          className={`note-card ${selectedNoteId === note.id ? 'selected' : ''}`}
          onClick={() => onSelect(note)}
        >
          <div className="meta">
            <h3>{note.title || 'Untitled'}</h3>
            <div className="small">{new Date(note.updatedAt || note.createdAt).toLocaleString()}</div>
          </div>
          <p>{stripText(note.content || '').slice(0, 120)}</p>
          <div style={{display:'flex', gap:8, marginTop:8}}>
            <button className="btn" onClick={(e)=>{e.stopPropagation(); onEdit(note)}}>Edit</button>
            <button style={{background:'#fff', border:'1px solid #eee', color:'#111'}} onClick={(e)=>{e.stopPropagation(); onDelete(note.id)}}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function stripText(html) {
  if (!html) return ''
  // simple strip tags
  return html.replace(/<[^>]+>/g, '')
}
