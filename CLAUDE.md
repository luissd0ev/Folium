# Directrices del Proyecto - Notes App

## Diseño Visual

**IMPORTANTE**: Todos los estilos CSS deben basarse en la aplicación original de Evernote Web.

- **Referencia de diseño**: https://www.evernote.com/client/web
- Inspeccionar elementos de Evernote para obtener valores exactos de:
  - Padding y margins
  - Tamaños de fuente
  - Espaciado entre elementos
  - Tamaños de iconos
  - Colores exactos
  - Border radius
  - Sombras y efectos

## Arquitectura

- React con Vite
- Context API para manejo de estado global
- Backend API: Node.js + Express + Firebase Firestore (puerto 3001)
- Comunicación HTTP con fetch API
- Auto-guardado con debounce de 1 segundo

## Componentes

- **Sidebar**: Búsqueda, nueva nota, lista de notebooks
- **NotesList**: Lista de notas filtradas
- **NoteEditor**: Editor principal con rich text
- **Toolbar**: Herramientas de formato
- **ColorPicker**: Selector de colores personalizado

## Estilos

### Colores (basados en Evernote original)

- **Sidebar y Notes List**: #262626 (rgb 38, 38, 38) - más claro
- **Editor**: #141414 (rgb 20, 20, 20) - más oscuro, casi negro
- **Search box background**: #141414
- **Borders**: #1a1a1a
- **Note divider (inactive)**: #41403f (0.8px solid)
- **Note selected border**: #3245bb (azul, 0.8px solid)
- **Text color**: #f9f8f8

### Layout

- Layout de 3 columnas con CSS Grid (240px, 380px, 1fr)
- Transiciones suaves para mostrar/ocultar paneles
- Iconos SVG con stroke redondeado
- Note cards: border-bottom para notas no seleccionadas, border-radius 12px para seleccionadas

## Funcionalidades

- CRUD completo de notas
- Sistema de notebooks
- Rich text editing con contentEditable
- Auto-guardado con debounce de 1 segundo
- Búsqueda de notas
- Toggle de paneles (sidebar, lista de notas)
- Modo pantalla completa

## API Backend

### Configuración
- **URL Base**: `http://localhost:3001/api`
- **Backend**: Node.js + Express + Firebase Firestore
- **Puerto**: 3001

### Endpoints Utilizados

**Notas:**
- `GET /notes` - Obtener todas las notas
- `POST /notes` - Crear nota nueva
- `PUT /notes/:id` - Actualizar nota
- `DELETE /notes/:id` - Eliminar nota

**Libretas:**
- `GET /notebooks` - Obtener todas las libretas
- `POST /notebooks` - Crear libreta nueva
- `DELETE /notebooks/:id` - Eliminar libreta

### Estructura de Datos

**Nota:**
```javascript
{
  id: string,
  title: string,
  body: string (HTML),
  notebook: string (ID de libreta),
  createdAt: ISO timestamp,
  updatedAt: ISO timestamp,
  userId: string
}
```

**Libreta:**
```javascript
{
  id: string,
  name: string,
  createdAt: ISO timestamp,
  userId: string
}
```

## Convenciones

- Usar español para UI y mensajes
- Nombres de archivo en PascalCase para componentes
- Props descriptivos y tipados
- Mantener componentes pequeños y reutilizables
- Todas las peticiones API usan async/await
- Manejo de errores con try/catch
