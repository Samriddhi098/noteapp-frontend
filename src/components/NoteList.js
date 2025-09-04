import React from 'react';
import NoteItem from './NoteItem';

const NoteList = ({ notes, onUpdateNote, onDeleteNote }) => {
  if (notes.length === 0) {
    return (
      <div className="no-notes">
        <p>No notes yet. Add your first note!</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      <h2>Your Notes ({notes.length})</h2>
      <div className="notes-container">
        {notes.map(note => (
          <NoteItem
            key={note.id}
            note={note}
            onUpdate={onUpdateNote}
            onDelete={onDeleteNote}
          />
        ))}
      </div>
    </div>
  );
};

export default NoteList;