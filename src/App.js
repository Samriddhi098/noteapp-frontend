import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import './App.css';

// Use environment variable or default to localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setNotes(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch notes');
      setLoading(false);
    }
  };

  const addNote = async (noteData) => {
    try {
      const response = await axios.post(API_BASE_URL, noteData);
      setNotes([response.data, ...notes]);
    } catch (err) {
      setError('Failed to add note');
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, noteData);
      setNotes(notes.map(note => note.id === id ? response.data : note));
    } catch (err) {
      setError('Failed to update note');
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setNotes(notes.filter(note => note.id !== id));
    } catch (err) {
      setError('Failed to delete note');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="App">
      <header className="app-header">
        <h1>Simple Note App</h1>
      </header>
      <main className="app-main">
        <NoteForm onAddNote={addNote} />
        <NoteList 
          notes={notes} 
          onUpdateNote={updateNote} 
          onDeleteNote={deleteNote} 
        />
      </main>
    </div>
  );
}

export default App;