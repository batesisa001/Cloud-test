export default function NotesList({ notes, selectedId, onSelect, onCreate, onDelete }) {
  return (
    <aside className="notes-list">
      <div className="notes-list-header">
        <h2>Your Notes</h2>
        <button type="button" className="primary" onClick={onCreate}>
          + New
        </button>
      </div>

      {notes.length === 0 ? (
        <p className="empty-state">No notes yet. Create your first one.</p>
      ) : (
        <ul>
          {notes.map((note) => (
            <li key={note.id} className={note.id === selectedId ? 'selected' : ''}>
              <button type="button" className="note-item" onClick={() => onSelect(note.id)}>
                <h3>{note.title || 'Untitled note'}</h3>
                <p>{new Date(note.updatedAt?.toDate?.() ?? note.updatedAt).toLocaleString()}</p>
              </button>
              <button
                type="button"
                className="danger-text"
                aria-label={`Delete ${note.title || 'note'}`}
                onClick={() => onDelete(note.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
