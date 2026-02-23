import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError('Por favor ingresa tu correo electrónico');
      return;
    }

    if (!showPassword) {
      // First step: show password field
      setShowPassword(true);
      return;
    }

    // Second step: login
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      if (error.code === 'auth/user-not-found') {
        setError('No existe una cuenta con este correo');
      } else if (error.code === 'auth/wrong-password') {
        setError('Contraseña incorrecta');
      } else if (error.code === 'auth/invalid-email') {
        setError('Correo electrónico inválido');
      } else {
        setError('Error al iniciar sesión. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/');
    } catch (error) {
      console.error('Google login error:', error);
      setError('Error al iniciar sesión con Google');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setShowPassword(false);
    setPassword('');
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-background-left"></div>
      <div className="login-background-right"></div>

      <div className="login-content">
        <div className="login-logo">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path
              d="M30 0C13.43 0 0 13.43 0 30s13.43 30 30 30 30-13.43 30-30S46.57 0 30 0zm0 55C16.19 55 5 43.81 5 30S16.19 5 30 5s25 11.19 25 25-11.19 25-25 25z"
              fill="#2DBD5B"
            />
            <circle cx="38" cy="22" r="3" fill="#2DBD5B" />
            <path
              d="M42 30c0 6.627-5.373 12-12 12s-12-5.373-12-12c0-2.5.77-4.82 2.08-6.74.52-.76 1.12-1.46 1.78-2.08C24.24 17.32 27 16 30 16c6.627 0 12 5.373 12 12z"
              fill="#2DBD5B"
            />
          </svg>
        </div>

        <h1 className="login-title">
          {showPassword ? 'Ingresa tu contraseña' : 'Iniciar sesión'}
        </h1>
        <p className="login-subtitle">
          {showPassword
            ? `para la cuenta ${email}`
            : 'para continuar con tu cuenta de Notes.'}
        </p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          {showPassword && (
            <button
              type="button"
              className="login-back-btn"
              onClick={handleBack}
            >
              ← Atrás
            </button>
          )}

          {!showPassword ? (
            <input
              type="email"
              className="login-input"
              placeholder="Dirección de correo electrónico o nombre de usuario"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
              disabled={loading}
            />
          ) : (
            <input
              type="password"
              className="login-input"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              disabled={loading}
            />
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={!email.trim() || (showPassword && !password.trim()) || loading}
          >
            {loading ? 'Cargando...' : 'Continuar'}
          </button>
        </form>

        {!showPassword && (
          <>
            <div className="login-divider">
              <span>o</span>
            </div>

            <div className="login-social">
              <button
                type="button"
                className="login-social-btn"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path
                    fill="#4285F4"
                    d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
                  />
                  <path
                    fill="#34A853"
                    d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"
                  />
                  <path
                    fill="#EA4335"
                    d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
                  />
                </svg>
                <span>Continuar con Google</span>
              </button>
            </div>

            <div className="login-links">
              <p>
                ¿No tienes una cuenta?{' '}
                <a href="/signup" className="login-link">
                  Regístrate
                </a>
              </p>
              <p>
                <a href="/reset-password" className="login-link-secondary">
                  ¿No puedes iniciar sesión? Haga clic aquí
                </a>
              </p>
            </div>
          </>
        )}

        {showPassword && (
          <div className="login-links">
            <p>
              <a href="/reset-password" className="login-link">
                ¿Olvidaste tu contraseña?
              </a>
            </p>
          </div>
        )}
      </div>

      <footer className="login-footer">
        <a href="#security">Security</a>
        <a href="#legal">Legal</a>
        <a href="#privacy">Privacy</a>
      </footer>
    </div>
  );
};

export default Login;
