# Folium - Notes App

Aplicación de notas moderna inspirada en Evernote, construida con React y Firebase.

## Características

- ✨ Editor de texto enriquecido
- 📚 Organización con libretas
- 🔍 Búsqueda de notas
- 🔐 Autenticación con Firebase (Email/Password y Google)
- 💾 Auto-guardado automático
- 🎨 Interfaz moderna inspirada en Evernote
- 📱 Diseño responsivo
- 🌙 Tema oscuro

## Tecnologías

- React 18
- Vite
- Firebase Authentication
- Firebase Hosting
- React Router
- Context API

## Requisitos Previos

- Node.js 14 o superior
- npm o yarn
- Cuenta de Firebase

## Instalación Local

1. Instalar dependencias:
```bash
npm install
```

2. Configurar Firebase:

Crear un archivo `src/config/firebase.js` con tus credenciales de Firebase:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
```

3. Configurar variables de entorno (opcional):

Crear un archivo `.env` en la raíz:

```env
VITE_API_URL=http://localhost:3001/api
```

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de build de producción
- `npm run lint` - Ejecutar linter

## Despliegue en Firebase Hosting

1. Instalar Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login en Firebase:
```bash
firebase login
```

3. Construir la aplicación:
```bash
npm run build
```

4. Desplegar:
```bash
firebase deploy --only hosting
```

## Configuración del Backend

Esta aplicación requiere el backend de Folium para funcionar. Asegúrate de:

1. Tener el backend ejecutándose (local o desplegado)
2. Actualizar la URL del API en `src/contexts/NotesContext.jsx`:

```javascript
const API_URL = 'https://tu-backend-url.vercel.app/api';
```

## Estructura del Proyecto

```
notes-app-react/
├── public/
├── src/
│   ├── components/
│   │   ├── ColorPicker.jsx
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── NoteEditor.jsx
│   │   ├── NotesList.jsx
│   │   ├── PrivateRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Signup.jsx
│   │   └── Signup.css
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   └── NotesContext.jsx
│   ├── config/
│   │   └── firebase.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .firebaserc
├── firebase.json
├── package.json
└── vite.config.js
```

## Características Principales

### Editor de Notas
- Formato de texto enriquecido (negrita, cursiva, subrayado)
- Encabezados (H1-H4)
- Listas (ordenadas y desordenadas)
- Cambio de color de texto
- Auto-guardado cada segundo

### Organización
- Libretas personalizadas
- Libreta "General" por defecto
- Contador de notas por libreta
- Búsqueda en tiempo real

### Autenticación
- Registro con email/password
- Login con email/password
- Login con Google
- Protección de rutas
- Sesión persistente

## Licencia

MIT
