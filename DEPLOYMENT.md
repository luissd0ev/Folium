# Guía de Despliegue - Folium

## Resumen
Esta guía te ayudará a desplegar:
- **Frontend**: Firebase Hosting
- **Backend**: Vercel
- **Código**: GitHub

---

## 1. Desplegar Frontend en Firebase Hosting

### Paso 1: Construir la aplicación
```bash
cd C:\Users\mendo\notes-app-react
npm run build
```

### Paso 2: Desplegar
```bash
firebase deploy --only hosting
```

**URL resultante**: `https://fb-crud-react-e2a5f.web.app`

---

## 2. Subir Código a GitHub

### Frontend

1. Crear repositorio en GitHub: https://github.com/new
   - Nombre: `Folium`
   - Visibilidad: Pública o Privada

2. Subir código:
```bash
cd C:\Users\mendo\notes-app-react
git init
git add .
git commit -m "Initial commit: Folium notes app

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
git branch -M main
git remote add origin https://github.com/luissd0ev/Folium.git
git push -u origin main
```

### Backend

1. Crear repositorio en GitHub: https://github.com/new
   - Nombre: `Folium-Backend`
   - Visibilidad: Privada (recomendado por seguridad)

2. Subir código:
```bash
cd C:\Users\mendo\notes-app-backend
git init
git add .
git commit -m "Initial commit: Folium backend API

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
git branch -M main
git remote add origin https://github.com/luissd0ev/Folium-Backend.git
git push -u origin main
```

---

## 3. Desplegar Backend en Vercel

### Paso 1: Instalar Vercel CLI
```bash
npm install -g vercel
```

### Paso 2: Login
```bash
vercel login
```

### Paso 3: Desplegar
```bash
cd C:\Users\mendo\notes-app-backend
vercel
```

Responde:
- **Set up and deploy**: Yes
- **Link to existing project**: No
- **Project name**: `folium-backend`
- **Directory**: `./` (Enter)
- **Override settings**: No

### Paso 4: Configurar Variables de Entorno

**Opción A: Por CLI**
```bash
vercel env add FIREBASE_PROJECT_ID production
# Pega: fb-crud-react-e2a5f

vercel env add FIREBASE_CLIENT_EMAIL production
# Pega tu client email del Service Account

vercel env add FIREBASE_PRIVATE_KEY production
# Pega tu private key completo (con \n)

vercel env add FRONTEND_URL production
# Pega: https://fb-crud-react-e2a5f.web.app
```

**Opción B: Por Dashboard**
1. Ve a https://vercel.com/dashboard
2. Selecciona tu proyecto `folium-backend`
3. Ve a Settings → Environment Variables
4. Agrega cada variable:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY`
   - `FRONTEND_URL`

### Paso 5: Redeploy con Variables
```bash
vercel --prod
```

**URL resultante**: `https://folium-backend.vercel.app` (o similar)

---

## 4. Conectar Frontend con Backend en Producción

### Paso 1: Actualizar URL del API

Edita `src/contexts/NotesContext.jsx` línea 7:

**Antes:**
```javascript
const API_URL = 'http://localhost:3001/api';
```

**Después:**
```javascript
const API_URL = 'https://TU-URL-DE-VERCEL.vercel.app/api';
```

Ejemplo:
```javascript
const API_URL = 'https://folium-backend.vercel.app/api';
```

### Paso 2: Rebuild y Redeploy Frontend
```bash
cd C:\Users\mendo\notes-app-react
npm run build
firebase deploy --only hosting
```

### Paso 3: Commit cambios
```bash
git add src/contexts/NotesContext.jsx
git commit -m "Update API URL for production"
git push origin main
```

---

## 5. Verificar Despliegue

### Frontend
1. Ve a: `https://fb-crud-react-e2a5f.web.app`
2. Regístrate o inicia sesión
3. Crea una nota de prueba

### Backend
1. Ve a: `https://TU-URL-DE-VERCEL.vercel.app/health`
2. Deberías ver:
```json
{
  "success": true,
  "message": "Notes API is running",
  "timestamp": "..."
}
```

### Logs de Vercel
```bash
vercel logs
```

---

## Solución de Problemas

### Error: CORS
**Síntoma**: Error de CORS en la consola del navegador

**Solución**: Verifica que `FRONTEND_URL` en Vercel sea exactamente:
```
https://fb-crud-react-e2a5f.web.app
```
(Sin barra final `/`)

### Error: 401 Unauthorized
**Síntoma**: Error 401 en las peticiones

**Solución**: 
1. Verifica que las credenciales de Firebase en Vercel sean correctas
2. Revisa que `FIREBASE_PRIVATE_KEY` tenga los `\n` correctos

### Error: Firebase not initialized
**Síntoma**: Error al inicializar Firebase en el backend

**Solución**: Verifica las 3 variables de Firebase en Vercel:
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

---

## URLs Finales

- **Frontend**: https://fb-crud-react-e2a5f.web.app
- **Backend**: https://TU-URL.vercel.app
- **Repositorio Frontend**: https://github.com/luissd0ev/Folium
- **Repositorio Backend**: https://github.com/luissd0ev/Folium-Backend

---

## Actualizaciones Futuras

### Actualizar Frontend
```bash
cd C:\Users\mendo\notes-app-react
# Hacer cambios...
git add .
git commit -m "Descripción de cambios"
git push origin main
npm run build
firebase deploy --only hosting
```

### Actualizar Backend
```bash
cd C:\Users\mendo\notes-app-backend
# Hacer cambios...
git add .
git commit -m "Descripción de cambios"
git push origin main
vercel --prod
```

---

## Costos

- **Firebase Hosting**: Gratis (Spark plan)
  - 10 GB storage
  - 360 MB/día transfer
  
- **Vercel**: Gratis (Hobby plan)
  - 100 GB bandwidth/mes
  - Funciones serverless incluidas

- **Firebase Firestore**: Gratis (Spark plan)
  - 1 GB storage
  - 50K lecturas/día
  - 20K escrituras/día

**Total**: $0/mes para uso personal/hobby
