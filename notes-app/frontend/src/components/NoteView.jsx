import React from 'react'

export default function NoteView({ note, onEdit, onDelete, onRefresh }) {
  return (
    <div className="card view">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
        <div>
          <h2 style={{margin:'0 0 8px 0'}}>{note.title || 'Untitled'}</h2>
          <div className="small">Last updated: {new Date(note.updatedAt || note.createdAt).toLocaleString()}</div>
        </div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn" onClick={onEdit}>Edit</button>
          <button style={{background:'#fff', border:'1px solid #eee'}} onClick={onDelete}>Delete</button>
        </div>
      </div>

      <div style={{marginTop:14, whiteSpace:'pre-wrap'}}>
        {note.content ? <div dangerouslySetInnerHTML={{__html: escapeHtml(note.content)}} /> : <div className="muted">No content</div>}
      </div>

      <div className="view-actions">
        <button style={{background:'#fff', border:'1px solid #e6eef7'}} onClick={onRefresh}>Refresh</button>
      </div>
    </div>
  )
}

// minimal sanitization for display - leaves basic tags; when using user content in production use a proper sanitizer.
function escapeHtml(text) {
  // for now assume text is plain - if you plan to allow HTML, integrate a sanitizer
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML.replace(/\n/g, '<br/>')
}
