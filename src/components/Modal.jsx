import { useState, useEffect } from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, onSubmit, title, description, placeholder, submitText = 'Crear' }) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setValue('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit(value.trim());
      setValue('');
    }
  };

  const handleCancel = () => {
    setValue('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h1 className="modal-title">{title}</h1>
          <button className="modal-close" onClick={handleCancel}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {description && (
          <p className="modal-description">{description}</p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="modal-input"
            placeholder={placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
          />

          <div className="modal-actions">
            <button type="button" className="modal-btn modal-btn-cancel" onClick={handleCancel}>
              Cancelar
            </button>
            <button
              type="submit"
              className="modal-btn modal-btn-submit"
              disabled={!value.trim()}
            >
              {submitText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
