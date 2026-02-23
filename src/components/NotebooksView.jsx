import { useState } from 'react';
import { useNotes } from '../contexts/NotesContext';
import Modal from './Modal';
import './NotebooksView.css';

const NotebooksView = () => {
  const { notebooks, notes, createNotebook, deleteNotebook, setCurrentNotebook, setCurrentView } = useNotes();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleNewNotebook = () => {
    setShowModal(true);
  };

  const handleCreateNotebook = (name) => {
    createNotebook(name);
    setShowModal(false);
  };

  const handleNotebookClick = (notebookId) => {
    setCurrentNotebook(notebookId);
    setCurrentView('notebook');
  };

  const getNotebookCount = (notebookId) => {
    return notes.filter((note) => note.notebook === notebookId).length;
  };

  const getNotebookDate = (notebook) => {
    const notebookNotes = notes.filter((note) => note.notebook === notebook.id);
    if (notebookNotes.length === 0) return notebook.createdAt;

    const latestNote = notebookNotes.reduce((latest, note) => {
      return new Date(note.updatedAt) > new Date(latest.updatedAt) ? note : latest;
    }, notebookNotes[0]);

    return latestNote.updatedAt;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const filteredNotebooks = searchQuery
    ? notebooks.filter((nb) => nb.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : notebooks;

  return (
    <div className="notebooks-view">
      <div className="notebooks-header">
        <h1>
          Libretas <span className="count">{notebooks.length}</span>
        </h1>
        <div className="notebooks-actions">
          <button className="new-notebook-btn-view" onClick={handleNewNotebook}>
            <span className="icon">+</span>
            Libreta nueva
          </button>
          <div className="notebooks-search">
            <input
              type="text"
              placeholder="Encontrar libretas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="notebooks-table">
        <div className="notebooks-table-header">
          <div className="col-title">Título</div>
          <div className="col-notes">Notas</div>
          <div className="col-updated">Actualizado</div>
          <div className="col-actions"></div>
        </div>

        <div className="notebooks-table-body">
          {filteredNotebooks.map((notebook) => (
            <div
              key={notebook.id}
              className="notebook-row"
              onClick={() => handleNotebookClick(notebook.id)}
            >
              <div className="col-title">
                <span className="notebook-icon">📓</span>
                <span className="notebook-name">{notebook.name}</span>
                <span className="notebook-count-badge">{getNotebookCount(notebook.id)}</span>
              </div>
              <div className="col-notes">{getNotebookCount(notebook.id)}</div>
              <div className="col-updated">{formatDate(getNotebookDate(notebook))}</div>
              <div className="col-actions">
                {notebook.id !== 'general' && (
                  <button
                    className="notebook-delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('¿Eliminar esta libreta? Las notas se moverán a "Notas generales"')) {
                        deleteNotebook(notebook.id);
                      }
                    }}
                  >
                    ⋯
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleCreateNotebook}
        title="Crear libreta nueva"
        description="Las libretas son útiles para agrupar notas sobre un mismo tema. Pueden ser privadas o compartidas."
        placeholder="Nombre de la libreta"
        submitText="Crear"
      />
    </div>
  );
};

export default NotebooksView;
