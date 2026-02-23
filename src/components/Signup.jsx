import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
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

    // Second step: create account
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      navigate('/');
    } catch (error) {
      console.error('Signup error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setError('Este correo ya está en uso');
      } else if (error.code === 'auth/invalid-email') {
        setError('Correo electrónico inválido');
      } else if (error.code === 'auth/weak-password') {
        setError('La contraseña es muy débil');
      } else {
        setError('Error al crear la cuenta. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setError('');
      setLoading(true);
      await loginWithGoogle();
      navigate('/');
    } catch (error) {
      console.error('Google signup error:', error);
      setError('Error al registrarse con Google');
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
    <div className="signup-container">
      <div className="signup-left">
        <div className="signup-content">
          <div className="signup-logo">
            <svg width="50" height="50" viewBox="0 0 60 60" fill="none">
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

          <h1 className="signup-title">
            {showPassword ? 'Crea tu contraseña' : '¡Bienvenido a Notes!'}
          </h1>
          <p className="signup-subtitle">
            {showPassword
              ? `para la cuenta ${email}`
              : 'Regístrate y comienza a tomar notas.'}
          </p>

          {error && <div className="signup-error">{error}</div>}

          <form onSubmit={handleSubmit} className="signup-form">
            {showPassword && (
              <button
                type="button"
                className="signup-back-btn"
                onClick={handleBack}
              >
                ← Atrás
              </button>
            )}

            {!showPassword ? (
              <input
                type="email"
                className="signup-input"
                placeholder="Dirección de correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoFocus
                disabled={loading}
              />
            ) : (
              <input
                type="password"
                className="signup-input"
                placeholder="Contraseña (mínimo 6 caracteres)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                disabled={loading}
              />
            )}

            <button
              type="submit"
              className="signup-btn"
              disabled={!email.trim() || (showPassword && !password.trim()) || loading}
            >
              {loading ? 'Creando cuenta...' : 'Continuar'}
            </button>
          </form>

          {!showPassword && (
            <>
              <div className="signup-divider">
                <span>o</span>
              </div>

              <div className="signup-social">
                <button
                  type="button"
                  className="signup-social-btn"
                  onClick={handleGoogleSignup}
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

              <p className="signup-terms">
                Al crear una cuenta, aceptas nuestros{' '}
                <a href="#terms">Términos de Servicio</a> y reconoces la
                recepción de nuestra{' '}
                <a href="#privacy">Política de Privacidad</a>.
              </p>
            </>
          )}

          <div className="signup-links">
            <p>
              ¿Ya tienes una cuenta?{' '}
              <a href="/login" className="signup-link">
                Inicia sesión
              </a>
            </p>
          </div>
        </div>

        <footer className="signup-footer">
          <a href="#security">Security</a>
          <a href="#legal">Legal</a>
          <a href="#privacy">Privacy</a>
        </footer>
      </div>

      <div className="signup-right">
        <div className="signup-decoration signup-decoration-green"></div>
        <div className="signup-decoration signup-decoration-pink"></div>
        <div className="signup-decoration signup-decoration-blue"></div>
        <div className="signup-decoration signup-decoration-orange"></div>

        <div className="signup-branding">
          <h2 className="signup-branding-title">
            Your<br />
            <span className="signup-branding-highlight">second</span><br />
            brain
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Signup;
