import { useEffect, useState } from "react";

function App() {
  const [ notes, setNotes ] = useState<any[]>([]); 
  const [text, setText] = useState('');

  useEffect(() => {
    window.api.loadNotes().then(setNotes)
  }, [])


  const addNote = async () => {
    if (!text.trim()) return

    const newNote = { title: text, createdAt: Date.now() }
    const updatedNotes = await window.api.saveNotes(newNote)

    setNotes(updatedNotes)
    setText('')
  }

  return (
     <div style={{ padding: 20 }}>
      <h2>My Notes</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
        style={{ padding: 8, width: '70%' }}
      />

      <button onClick={addNote} style={{ marginLeft: 10 }}>
        Save
      </button>

      {notes.length === 0 && <p>No notes yet</p>}

      <ul>
        {notes.map((n, i) => (
          <li key={i}>{n.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default App;