import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../contexts/AuthContext'
import NotesList from '../components/NotesList'
import NoteEditor from '../components/NoteEditor'

export default function DashboardPage() {
  const { user, logOut } = useAuth()
  const [notes, setNotes] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [draft, setDraft] = useState({ title: '', body: '' })
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!user) return undefined

    const notesQuery = query(
      collection(db, 'notes'),
      where('ownerUid', '==', user.uid),
      orderBy('updatedAt', 'desc'),
    )

    return onSnapshot(notesQuery, (snapshot) => {
      const data = snapshot.docs.map((noteDoc) => ({ id: noteDoc.id, ...noteDoc.data() }))
      setNotes(data)

      if (!selectedId && data[0]) {
        setSelectedId(data[0].id)
      }

      if (selectedId && !data.find((note) => note.id === selectedId)) {
        setSelectedId(data[0]?.id ?? '')
      }
    })
  }, [selectedId, user])

  const selectedNote = useMemo(
    () => notes.find((note) => note.id === selectedId) ?? null,
    [notes, selectedId],
  )

  useEffect(() => {
    if (selectedNote) {
      setDraft({
        title: selectedNote.title ?? '',
        body: selectedNote.body ?? '',
      })
    }
  }, [selectedNote])

  const createNote = async () => {
    if (!user) return

    const newNote = {
      ownerUid: user.uid,
      title: 'Untitled note',
      body: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    const created = await addDoc(collection(db, 'notes'), newNote)
    setSelectedId(created.id)
    setStatus('Note created.')
  }

  const saveNote = async () => {
    if (!selectedNote) return

    await updateDoc(doc(db, 'notes', selectedNote.id), {
      title: draft.title.trim() || 'Untitled note',
      body: draft.body,
      updatedAt: serverTimestamp(),
    })
    setStatus('Note saved.')
  }

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, 'notes', id))
    setStatus('Note deleted.')
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Cloud Notes</h1>
          <p>{user?.email}</p>
        </div>
        <button className="secondary" type="button" onClick={logOut}>
          Log out
        </button>
      </header>

      {status && <p className="status-pill">{status}</p>}

      <div className="dashboard-layout">
        <NotesList
          notes={notes}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onCreate={createNote}
          onDelete={deleteNote}
        />

        <NoteEditor note={selectedNote} draft={draft} onDraftChange={setDraft} onSave={saveNote} />
      </div>
    </main>
  )
}
