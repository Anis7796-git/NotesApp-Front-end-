import React from "react";
import { baseURL } from "../api/baseUrl";


function NoteItem({ note, onDelete }) {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <a
        href={`${baseURL}/api/notes/share/${note.shareUrl}`}
        target="_blank"
        rel="noreferrer"
      >
        Share
      </a>
      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  );
}

export default NoteItem;
