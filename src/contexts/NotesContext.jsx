import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';

const NotesContext = createContext();

// API Configuration
const API_URL = 'https://notes-app-backend-teal.vercel.app/api';

// Helper function to get auth headers
const getAuthHeaders = async () => {
  const headers = {
    'Content-Type': 'application/json',
  };

  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return context;
};

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [notebooks, setNotebooks] = useState([]);
  const [currentNoteId, setCurrentNoteId] = useState(null);
  const [currentNotebook, setCurrentNotebook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState('all-notes');
  const [loading, setLoading] = useState(true);

  // Load initial data from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const headers = await getAuthHeaders();

        // Load notebooks
        const notebooksRes = await fetch(`${API_URL}/notebooks`, { headers });
        const notebooksData = await notebooksRes.json();

        if (notebooksData.success) {
          setNotebooks(notebooksData.notebooks);
        }

        // Load notes
        const notesRes = await fetch(`${API_URL}/notes`, { headers });
        const notesData = await notesRes.json();

        if (notesData.success) {
          setNotes(notesData.notes);
          if (notesData.notes.length > 0) {
            setCurrentNoteId(notesData.notes[0].id);
          }
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const createNote = async () => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/notes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: '',
          body: '',
          notebook: currentNotebook || 'general',
        }),
      });

      const data = await response.json();

      if (data.success) {
        setNotes((prev) => [data.note, ...prev]);
        setCurrentNoteId(data.note.id);
        return data.note;
      }
    } catch (error) {
      console.error('Error creating note:', error);
    }
  };

  const updateNote = async (id, updates) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/notes/${id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(updates),
      });

      const data = await response.json();

      if (data.success) {
        setNotes((prev) =>
          prev.map((note) =>
            note.id === id ? data.note : note
          )
        );
      }
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  const deleteNote = async (id) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/notes/${id}`, {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (data.success) {
        setNotes((prev) => prev.filter((note) => note.id !== id));

        // Select next note or clear
        const remainingNotes = notes.filter((note) => note.id !== id);
        if (remainingNotes.length > 0) {
          setCurrentNoteId(remainingNotes[0].id);
        } else {
          setCurrentNoteId(null);
        }
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const createNotebook = async (name) => {
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/notebooks`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ name }),
      });

      const data = await response.json();

      if (data.success) {
        setNotebooks((prev) => [...prev, data.notebook]);
        return data.notebook;
      }
    } catch (error) {
      console.error('Error creating notebook:', error);
    }
  };

  const deleteNotebook = async (id) => {
    if (id === 'general') {
      return false;
    }

    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`${API_URL}/notebooks/${id}`, {
        method: 'DELETE',
        headers,
      });

      const data = await response.json();

      if (data.success) {
        // Move notes to general notebook locally
        setNotes((prev) =>
          prev.map((note) =>
            note.notebook === id ? { ...note, notebook: 'general' } : note
          )
        );

        setNotebooks((prev) => prev.filter((nb) => nb.id !== id));

        if (currentNotebook === id) {
          setCurrentNotebook(null);
        }

        return true;
      }
    } catch (error) {
      console.error('Error deleting notebook:', error);
      return false;
    }
  };

  const getCurrentNote = () => {
    return notes.find((note) => note.id === currentNoteId);
  };

  const getFilteredNotes = () => {
    let filtered = notes;

    // Filter by notebook
    if (currentNotebook) {
      filtered = filtered.filter((note) => note.notebook === currentNotebook);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((note) => {
        const plainText = note.body.replace(/<[^>]*>/g, '');
        return (
          note.title.toLowerCase().includes(query) ||
          plainText.toLowerCase().includes(query)
        );
      });
    }

    return filtered;
  };

  const value = {
    notes,
    notebooks,
    currentNoteId,
    currentNotebook,
    searchQuery,
    currentView,
    loading,
    setCurrentNoteId,
    setCurrentNotebook,
    setSearchQuery,
    setCurrentView,
    createNote,
    updateNote,
    deleteNote,
    createNotebook,
    deleteNotebook,
    getCurrentNote,
    getFilteredNotes,
  };

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
};
