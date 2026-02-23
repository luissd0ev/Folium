import { useNotes } from '../contexts/NotesContext';

const NotesList = () => {
  const { currentNoteId, setCurrentNoteId, getFilteredNotes } = useNotes();

  const filteredNotes = getFilteredNotes();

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

  const getPlainText = (html) => {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || '';
  };

  return (
    <section className="notes-list">
      <div className="notes-header">
        <h2>
          Mis Notas <span className="count">[{filteredNotes.length}]</span>
        </h2>
        <span className="notes-total">{filteredNotes.length}</span>
      </div>

      <div className="notes-container">
        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <div className="empty-state-text">No hay notas todavía</div>
          </div>
        ) : (
          filteredNotes.map((note) => {
            const plainText = getPlainText(note.body);
            const preview = plainText.substring(0, 60);

            return (
              <div
                key={note.id}
                className={`note-card ${note.id === currentNoteId ? 'active' : ''}`}
                onClick={() => setCurrentNoteId(note.id)}
              >
                <div className="note-card-title">{note.title || 'Sin título'}</div>
                <div className="note-card-preview">{preview || 'Sin contenido'}</div>
                <div className="note-card-date">{formatDate(note.updatedAt)}</div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default NotesList;
