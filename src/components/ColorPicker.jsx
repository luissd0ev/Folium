import { useState, useRef, useEffect } from 'react';
import './ColorPicker.css';

const ColorPicker = ({ onColorChange, defaultColor = '#e0e0e0', type = 'text' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const dropdownRef = useRef(null);

  // Paleta de colores similar a Evernote
  const colors = [
    '#000000', // Negro
    '#434343', // Gris oscuro
    '#666666', // Gris medio
    '#999999', // Gris claro
    '#b7b7b7', // Gris muy claro
    '#cccccc', // Gris pálido
    '#d9d9d9', // Gris casi blanco
    '#efefef', // Gris blanquecino
    '#f3f3f3', // Casi blanco
    '#ffffff', // Blanco
    '#980000', // Rojo oscuro
    '#ff0000', // Rojo
    '#ff9900', // Naranja
    '#ffff00', // Amarillo
    '#00ff00', // Verde lima
    '#00ffff', // Cian
    '#4a86e8', // Azul
    '#9900ff', // Morado
    '#ff00ff', // Magenta
    '#e6b8af', // Rosa claro
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    onColorChange(color);
    setIsOpen(false);
  };

  const handleCustomColor = (e) => {
    const color = e.target.value;
    setSelectedColor(color);
    onColorChange(color);
  };

  return (
    <div className="color-picker-container" ref={dropdownRef}>
      <button
        className="color-picker-button"
        onClick={() => setIsOpen(!isOpen)}
        title={type === 'text' ? 'Color de texto' : 'Color de resaltado'}
      >
        <div className="color-preview" style={{ backgroundColor: selectedColor }}>
          {type === 'highlight' && <div className="highlight-indicator">A</div>}
        </div>
      </button>

      {isOpen && (
        <div className="color-picker-dropdown">
          <div className="color-picker-custom">
            <input
              type="color"
              value={selectedColor}
              onChange={handleCustomColor}
              className="color-picker-input"
            />
          </div>

          <button
            className="color-auto-button"
            onClick={() => handleColorSelect(type === 'text' ? '#e0e0e0' : 'transparent')}
          >
            <div className="color-auto-swatch"></div>
            <span>Automático</span>
          </button>

          <div className="color-grid">
            {colors.map((color) => (
              <button
                key={color}
                className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => handleColorSelect(color)}
                title={color}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
