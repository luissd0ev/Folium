import { useState, useEffect, useRef } from 'react';
import { useNotes } from '../contexts/NotesContext';
import Toolbar from './Toolbar';

const NoteEditor = ({ showSidebar, showNotesList, isFullscreen, onToggleSidebar, onToggleNotesList, onToggleFullscreen }) => {
  const { getCurrentNote, updateNote, deleteNote, createNote, currentNoteId, notebooks } = useNotes();
  const [title, setTitle] = useState('');
  const [saveIndicator, setSaveIndicator] = useState(false);
  const [showToolbar, setShowToolbar] = useState(false);
  const bodyRef = useRef(null);
  const autoSaveTimer = useRef(null);

  const currentNote = getCurrentNote();

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      if (bodyRef.current) {
        bodyRef.current.innerHTML = currentNote.body || '';
      }
    } else {
      setTitle('');
      if (bodyRef.current) {
        bodyRef.current.innerHTML = '';
      }
    }
  }, [currentNoteId]);

  // Show/hide toolbar based on focus and selection
  useEffect(() => {
    const handleFocus = () => setShowToolbar(true);
    const handleBlur = () => {
      // Only hide if there's no text selection
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection || selection.toString().length === 0) {
          setShowToolbar(false);
        }
      }, 100);
    };

    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) {
        setShowToolbar(true);
      }
    };

    const bodyElement = bodyRef.current;
    if (bodyElement) {
      bodyElement.addEventListener('focus', handleFocus);
      bodyElement.addEventListener('blur', handleBlur);
    }

    document.addEventListener('selectionchange', handleSelectionChange);

    return () => {
      if (bodyElement) {
        bodyElement.removeEventListener('focus', handleFocus);
        bodyElement.removeEventListener('blur', handleBlur);
      }
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, []);

  const handleSave = () => {
    if (!currentNote) return;

    const updates = {
      title: title.trim() || 'Sin título',
      body: bodyRef.current?.innerHTML || '',
    };

    updateNote(currentNote.id, updates);

    // Show save indicator
    setSaveIndicator(true);
    setTimeout(() => setSaveIndicator(false), 2000);
  };

  const handleEdit = () => {
    // If no note is selected, create a new one automatically
    if (!currentNote) {
      createNote();
      return;
    }

    clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(handleSave, 1000);
  };

  const handleDelete = () => {
    if (!currentNote) return;

    if (confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      deleteNote(currentNote.id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Hace un momento';
    if (minutes < 60) return `Hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
    if (hours < 24) return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    if (days < 7) return `Hace ${days} día${days > 1 ? 's' : ''}`;

    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getNotebookName = () => {
    if (!currentNote) return '';
    const notebook = notebooks.find(nb => nb.id === currentNote.notebook);
    return notebook?.name || 'Notas generales';
  };

  return (
    <main className="note-editor">
      <div className="editor-inner">
        {/* Header with breadcrumb and toggle buttons - ALWAYS visible */}
        <div className="editor-header">
          <div className="editor-header-left">
            {!showNotesList && (
              <button
                className="toggle-btn icon-btn"
                onClick={onToggleNotesList}
                title="Mostrar lista de notas"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            {showNotesList && (
              <button
                className="toggle-btn icon-btn"
                onClick={onToggleNotesList}
                title="Ocultar lista de notas"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6 12L2 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            <button
              className="toggle-btn icon-btn"
              onClick={onToggleFullscreen}
              title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
            >
              {isFullscreen ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14 9v5H9M2 7V2h5M9 2h5v5M7 14H2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 2H2v4M10 14h4v-4M14 2h-4v4M2 14h4v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
            {currentNote && (
              <nav className="breadcrumb">
                <span className="breadcrumb-item">{getNotebookName()}</span>
                <span className="breadcrumb-separator">›</span>
                <span className="breadcrumb-item current">{currentNote.title || 'Sin título'}</span>
              </nav>
            )}
          </div>
        </div>

        {/* Toolbar - Space always present, visibility changes */}
        <div style={{ visibility: showToolbar ? 'visible' : 'hidden' }}>
          <Toolbar onDelete={handleDelete} />
        </div>

        <div className="editor-content">
          <input
            type="text"
            className="note-title"
            placeholder="Título de la nota"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              handleEdit();
            }}
            onFocus={() => setShowToolbar(true)}
          />
          <div
            ref={bodyRef}
            className="note-body"
            contentEditable={true}
            data-placeholder="Empieza a escribir tu nota aquí..."
            onInput={handleEdit}
            onDrop={(e) => e.preventDefault()}
          />
        </div>

        <div className="editor-footer">
          <div className="last-modified">
            {currentNote && `Última modificación: ${formatDate(currentNote.updatedAt)}`}
          </div>
          <div className={`save-indicator ${saveIndicator ? 'show' : ''}`}>✓ Guardado</div>
        </div>
      </div>
    </main>
  );
};

export default NoteEditor;
