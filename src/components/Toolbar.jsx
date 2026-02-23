import { useState, useEffect } from 'react';
import ColorPicker from './ColorPicker';

const Toolbar = ({ onDelete }) => {
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
  });

  useEffect(() => {
    const updateToolbarState = () => {
      setActiveFormats({
        bold: document.queryCommandState('bold'),
        italic: document.queryCommandState('italic'),
        underline: document.queryCommandState('underline'),
        strikeThrough: document.queryCommandState('strikeThrough'),
      });
    };

    document.addEventListener('selectionchange', updateToolbarState);
    return () => document.removeEventListener('selectionchange', updateToolbarState);
  }, []);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const handleFontSize = (e) => {
    execCommand('fontSize', 7);
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const span = range.commonAncestorContainer.parentElement;
      if (span && span.tagName === 'FONT') {
        span.style.fontSize = e.target.value;
        span.removeAttribute('size');
      }
    }
  };

  const handleLink = () => {
    const url = prompt('Ingresa la URL:');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const handleHeading = (level) => {
    if (level === 'p') {
      execCommand('formatBlock', 'p');
    } else {
      execCommand('formatBlock', `h${level}`);
    }
  };

  const handleAlignment = (align) => {
    if (align === 'left') execCommand('justifyLeft');
    else if (align === 'center') execCommand('justifyCenter');
    else if (align === 'right') execCommand('justifyRight');
    else if (align === 'justify') execCommand('justifyFull');
  };

  return (
    <div className="editor-toolbar">
      <div className="toolbar-group">
        <button
          className={`toolbar-btn ${activeFormats.bold ? 'active' : ''}`}
          onClick={() => execCommand('bold')}
          title="Negrita"
        >
          <strong>B</strong>
        </button>
        <button
          className={`toolbar-btn ${activeFormats.italic ? 'active' : ''}`}
          onClick={() => execCommand('italic')}
          title="Cursiva"
        >
          <em>I</em>
        </button>
        <button
          className={`toolbar-btn ${activeFormats.underline ? 'active' : ''}`}
          onClick={() => execCommand('underline')}
          title="Subrayar"
        >
          <u>U</u>
        </button>
        <button
          className={`toolbar-btn ${activeFormats.strikeThrough ? 'active' : ''}`}
          onClick={() => execCommand('strikeThrough')}
          title="Tachado"
        >
          <s>S</s>
        </button>
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <select
          className="toolbar-select"
          onChange={handleFontSize}
          title="Tamaño de fuente"
          defaultValue="16px"
        >
          <option value="12px">12</option>
          <option value="14px">14</option>
          <option value="16px">16</option>
          <option value="18px">18</option>
          <option value="20px">20</option>
          <option value="24px">24</option>
          <option value="32px">32</option>
        </select>

        <ColorPicker
          onColorChange={(color) => execCommand('foreColor', color)}
          defaultColor="#e0e0e0"
          type="text"
        />

        <ColorPicker
          onColorChange={(color) => execCommand('backColor', color)}
          defaultColor="#ffff00"
          type="highlight"
        />
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <select
          className="toolbar-select"
          onChange={(e) => handleHeading(e.target.value)}
          title="Nivel de encabezado"
          defaultValue="p"
        >
          <option value="p">Normal</option>
          <option value="1">H1</option>
          <option value="2">H2</option>
          <option value="3">H3</option>
          <option value="4">H4</option>
        </select>
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => execCommand('insertUnorderedList')}
          title="Lista con viñetas"
        >
          • Lista
        </button>
        <button
          className="toolbar-btn"
          onClick={() => execCommand('insertOrderedList')}
          title="Lista numerada"
        >
          1. Lista
        </button>
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <button className="toolbar-btn" onClick={handleLink} title="Insertar enlace">
          🔗
        </button>
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => handleAlignment('left')}
          title="Alinear a la izquierda"
        >
          ⬅
        </button>
        <button
          className="toolbar-btn"
          onClick={() => handleAlignment('center')}
          title="Centrar"
        >
          ↔
        </button>
        <button
          className="toolbar-btn"
          onClick={() => handleAlignment('right')}
          title="Alinear a la derecha"
        >
          ➡
        </button>
      </div>

      <div className="toolbar-separator"></div>

      <div className="toolbar-group">
        <button
          className="toolbar-btn"
          onClick={() => execCommand('indent')}
          title="Aumentar sangría"
        >
          →|
        </button>
        <button
          className="toolbar-btn"
          onClick={() => execCommand('outdent')}
          title="Disminuir sangría"
        >
          |←
        </button>
      </div>

      <div className="toolbar-group ml-auto">
        <button className="toolbar-btn delete-btn" onClick={onDelete} title="Eliminar nota">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
