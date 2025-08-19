import React, { useState } from 'react'

export default function NoteEditor({ note = {}, onSave, onCancel }) {
  const [title, setTitle] = useState(note.title || '')
  const [content, setContent] = useState(note.content || '')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!title.trim() && !content.trim()) {
      alert('Title or content required')
      return
    }
    setSaving(true)
    try {
      await onSave({ title: title.trim(), content: content.trim() })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card editor">
      <div className="field">
        <input
          className="input"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>

      <div className="field" style={{flex:1}}>
        <textarea
          className="textarea"
          placeholder="Write your note..."
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </div>

      <div style={{display:'flex', gap:8, marginTop:12}}>
        <button className="btn" onClick={save} disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button style={{background:'#fff', border:'1px solid #e6eef7'}} onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}
