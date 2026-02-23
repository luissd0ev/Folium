import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotesProvider, useNotes } from './contexts/NotesContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './components/Login';
import Signup from './components/Signup';
import Sidebar from './components/Sidebar';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import NotebooksView from './components/NotebooksView';
import './App.css';

function AppContent() {
  const { currentView } = useNotes();
  const [showSidebar, setShowSidebar] = useState(true);
  const [showNotesList, setShowNotesList] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      setShowSidebar(false);
      setShowNotesList(false);
    } else {
      setShowSidebar(true);
      setShowNotesList(true);
    }
  };

  if (currentView === 'notebooks') {
    return (
      <div className="app-container-full">
        <Sidebar />
        <NotebooksView />
      </div>
    );
  }

  return (
    <div className={`app-container ${!showSidebar ? 'hide-sidebar' : ''} ${!showNotesList ? 'hide-notes-list' : ''}`}>
      <Sidebar />
      <NotesList />
      <NoteEditor
        showSidebar={showSidebar}
        showNotesList={showNotesList}
        isFullscreen={isFullscreen}
        onToggleSidebar={() => setShowSidebar(!showSidebar)}
        onToggleNotesList={() => setShowNotesList(!showNotesList)}
        onToggleFullscreen={toggleFullscreen}
      />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Private routes */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <NotesProvider>
                  <AppContent />
                </NotesProvider>
              </PrivateRoute>
            }
          />

          {/* Redirect unknown routes to home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
