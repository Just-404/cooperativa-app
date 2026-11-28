import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ProtectedRoute({ roles, allowPasswordChange = false }) {
  const { user, isReady } = useAuth();

  if (!isReady) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.debeCambiarContrasena && !allowPasswordChange) return <Navigate to="/cambiar-contrasena" replace />;
  if (!user.debeCambiarContrasena && allowPasswordChange) return <Navigate to="/" replace />;
  if (roles && !roles.includes(user.rol)) return <Navigate to="/" replace />;

  return <Outlet />;
}
