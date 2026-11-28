import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, LogOut } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext.jsx';

export default function CambiarContrasenaPage() {
  const { user, cambiarContrasena, logout } = useAuth();
  const navigate = useNavigate();
  const [passwordGenerica, setPasswordGenerica] = useState('');
  const [nuevaPassword, setNuevaPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (nuevaPassword !== confirmarPassword) {
      setError('Las nuevas contraseñas no coinciden.');
      return;
    }

    setCargando(true);
    try {
      await cambiarContrasena(passwordGenerica, nuevaPassword, confirmarPassword);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.error?.message || 'No se pudo cambiar la contraseña');
    } finally {
      setCargando(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="login-page">
      <div className="login-split">
        <aside className="login-hero">
          <div className="login-hero-text">
            <h1>CoopAhorros</h1>
            <p>Actualiza tu contraseña temporal para continuar</p>
          </div>
        </aside>

        <main className="login-panel">
          <form onSubmit={handleSubmit} className="login-form">
            <h2>Cambiar contraseña</h2>
            <p className="login-subtitle">Por seguridad, reemplaza la contraseña genérica que te proporcionó el administrador.</p>

            <div className="password-change-feedback">
              {error && <div className="alert error" role="alert">{error}</div>}
            </div>

            <div className="field">
              <label htmlFor="cambio-usuario">Usuario</label>
              <input
                id="cambio-usuario"
                value={`${user?.nombre || ''} (${user?.email || ''})`}
                readOnly
              />
            </div>
            <div className="field">
              <label htmlFor="password-generica">Contraseña genérica</label>
              <input
                id="password-generica"
                type="password"
                value={passwordGenerica}
                onChange={(e) => setPasswordGenerica(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <div className="field">
              <label htmlFor="nueva-password">Nueva contraseña</label>
              <input
                id="nueva-password"
                type="password"
                value={nuevaPassword}
                onChange={(e) => setNuevaPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />
              <small>Debe tener al menos 8 caracteres.</small>
            </div>
            <div className="field">
              <label htmlFor="confirmar-password">Confirmar nueva contraseña</label>
              <input
                id="confirmar-password"
                type="password"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
                required
                minLength={8}
                autoComplete="new-password"
              />
            </div>

            <button className="btn primary login-submit" type="submit" disabled={cargando}>
              <KeyRound size={16} aria-hidden="true" />
              {cargando ? 'Cambiando…' : 'Cambiar contraseña'}
            </button>
            <button className="btn secondary password-change-logout" type="button" onClick={handleLogout} disabled={cargando}>
              <LogOut size={16} aria-hidden="true" /> Cerrar sesión
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
