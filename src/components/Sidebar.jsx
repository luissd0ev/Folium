import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../contexts/NotesContext';
import { useAuth } from '../contexts/AuthContext';
import Modal from './Modal';

const Sidebar = () => {
  const {
    notes,
    searchQuery,
    currentView,
    setSearchQuery,
    createNote,
    createNotebook,
    setCurrentView,
    setCurrentNotebook,
  } = useNotes();

  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();
  const [showNotebookModal, setShowNotebookModal] = useState(false);

  const handleNewNote = () => {
    createNote();
  };

  const handleNotesClick = () => {
    setCurrentNotebook(null);
    setCurrentView('all-notes');
  };

  const handleNotebooksClick = () => {
    setCurrentView('notebooks');
  };

  const handleNewNotebook = () => {
    setShowNotebookModal(true);
  };

  const handleCreateNotebook = (name) => {
    createNotebook(name);
    setShowNotebookModal(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <aside className="sidebar">
      <div className="search-box">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="search-icon">
          <path fill="currentColor" d="M16.47 11.273a5.197 5.197 0 1 0-10.395 0 5.197 5.197 0 0 0 10.395 0m1.25 0c0 1.554-.552 2.98-1.469 4.093l2.741 2.742a.625.625 0 0 1-.884.884l-2.74-2.741a6.447 6.447 0 1 1 2.352-4.978"></path>
        </svg>
        <input
          type="text"
          placeholder="Buscar"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="sidebar-actions">
        <button className="new-note-btn" onClick={handleNewNote}>
          <span className="icon">+</span>
          Nota
        </button>
      </div>

      <nav className="nav-menu">
        <div
          className={`notebook-item ${currentView === 'all-notes' || currentView === 'notebook' ? 'active' : ''}`}
          onClick={handleNotesClick}
        >
          <span className="notebook-icon">📝</span>
          <span className="notebook-name">Notas</span>
          <span className="notebook-count">{notes.length}</span>
          <button
            className="notebook-add-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleNewNote();
            }}
            title="Nueva nota"
          >
            +
          </button>
        </div>

        <div
          className={`notebook-item ${currentView === 'notebooks' ? 'active' : ''}`}
          onClick={handleNotebooksClick}
        >
          <span className="notebook-icon">📚</span>
          <span className="notebook-name">Libretas</span>
          <button
            className="notebook-add-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleNewNotebook();
            }}
            title="Nueva libreta"
          >
            +
          </button>
        </div>
      </nav>

      <div className="user-section">
        <div className="user-info">{currentUser?.email || 'Usuario'}</div>
        <button className="logout-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>

      <Modal
        isOpen={showNotebookModal}
        onClose={() => setShowNotebookModal(false)}
        onSubmit={handleCreateNotebook}
        title="Crear libreta nueva"
        description="Las libretas son útiles para agrupar notas sobre un mismo tema. Pueden ser privadas o compartidas."
        placeholder="Nombre de la libreta"
        submitText="Crear"
      />
    </aside>
  );
};

export default Sidebar;
