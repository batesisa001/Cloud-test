export default function NoteEditor({ note, draft, onDraftChange, onSave }) {
  if (!note) {
    return (
      <section className="editor empty-editor">
        <p>Select a note from the list or create a new one.</p>
      </section>
    )
  }

  return (
    <section className="editor">
      <div className="editor-row">
        <input
          className="title-input"
          placeholder="Title"
          value={draft.title}
          onChange={(e) => onDraftChange({ ...draft, title: e.target.value })}
        />
        <button type="button" className="primary" onClick={onSave}>
          Save
        </button>
      </div>

      <textarea
        placeholder="Write your note here..."
        value={draft.body}
        onChange={(e) => onDraftChange({ ...draft, body: e.target.value })}
      />

      <div className="timestamps">
        <span>Created: {new Date(note.createdAt?.toDate?.() ?? note.createdAt).toLocaleString()}</span>
        <span>Updated: {new Date(note.updatedAt?.toDate?.() ?? note.updatedAt).toLocaleString()}</span>
      </div>
    </section>
  )
}
