import React, { useEffect, useState } from 'react'
import {
  fetchNotes,
  createNote as apiCreateNote,
  updateNote as apiUpdateNote,
  deleteNote as apiDeleteNote
} from './api'
import NotesList from './components/NotesList'
import NoteEditor from './components/NoteEditor'
import NoteView from './components/NoteView'
import SearchBar from './components/SearchBar'

export default function App() {
  const [notes, setNotes] = useState([])
  const [selectedNote, setSelectedNote] = useState(null)
  const [editingNote, setEditingNote] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const loadNotes = async () => {
    setLoading(true)
    try {
      const data = await fetchNotes()
      setNotes(data)
      // preserve selected if exists
      if (selectedNote) {
        const updated = data.find(n => n.id === selectedNote.id) || null
        setSelectedNote(updated)
      }
    } catch (err) {
      console.error(err)
      setError('Failed to load notes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotes()
    // eslint-disable-next-line
  }, [])

  const handleCreate = async (note) => {
    try {
      const created = await apiCreateNote(note)
      setNotes(prev => [created, ...prev])
      setSelectedNote(created)
      setEditingNote(null)
    } catch (err) {
      console.error(err)
      setError('Failed to create note')
    }
  }

  const handleUpdate = async (id, updates) => {
    try {
      const updated = await apiUpdateNote(id, updates)
      setNotes(prev => prev.map(n => (n.id === id ? updated : n)))
      setSelectedNote(updated)
      setEditingNote(null)
    } catch (err) {
      console.error(err)
      setError('Failed to update note')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this note?')) return
    try {
      await apiDeleteNote(id)
      setNotes(prev => prev.filter(n => n.id !== id))
      if (selectedNote?.id === id) setSelectedNote(null)
    } catch (err) {
      console.error(err)
      setError('Failed to delete note')
    }
  }

  const filteredNotes = notes.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="app">
      <header className="topbar">
        <h1>Notes</h1>
        <div className="top-actions">
          <button
            className="btn"
            onClick={() => setEditingNote({ title: '', content: '' })}
          >
            + New Note
          </button>
        </div>
      </header>

      <div className="container">
        <aside className="sidebar">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          {loading ? (
            <div className="muted">Loading...</div>
          ) : (
            <NotesList
              notes={filteredNotes}
              onSelect={note => {
                setSelectedNote(note)
                setEditingNote(null)
              }}
              selectedNoteId={selectedNote?.id}
              onEdit={note => {
                setEditingNote(note)
              }}
              onDelete={handleDelete}
            />
          )}
        </aside>

        <main className="main">
          {error && <div className="error">{error}</div>}

          {editingNote ? (
            <NoteEditor
              note={editingNote}
              onCancel={() => setEditingNote(null)}
              onSave={async (payload) => {
                if (editingNote.id) {
                  await handleUpdate(editingNote.id, payload)
                } else {
                  await handleCreate(payload)
                }
              }}
            />
          ) : selectedNote ? (
            <NoteView
              note={selectedNote}
              onEdit={() => setEditingNote(selectedNote)}
              onDelete={() => handleDelete(selectedNote.id)}
              onRefresh={loadNotes}
            />
          ) : (
            <div className="empty">Select a note or create a new one.</div>
          )}
        </main>
      </div>

      <footer className="footer">
        <small>Simple notes app • Frontend only</small>
      </footer>
    </div>
  )
}
