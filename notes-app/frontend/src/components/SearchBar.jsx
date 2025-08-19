import React from 'react'

export default function SearchBar({ value = '', onChange }) {
  return (
    <div className="search">
      <input
        placeholder="Search notes..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <button
        className="btn"
        onClick={() => {
          onChange('')
        }}
      >
        Clear
      </button>
    </div>
  )
}
