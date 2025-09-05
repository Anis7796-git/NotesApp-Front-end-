import ShareNote from "./ShareNote";

const NoteList = ({ notes, onDelete, token }) => {
  if (!notes || notes.length === 0) {
    return <p>No notes available. Add a note!</p>;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => onDelete(note.id)}>Delete</button>
          <ShareNote noteId={note.id} token={token} />
        </div>
      ))}
    </div>
  );
};
export default NoteList; // ✅ Make sure this line exists
