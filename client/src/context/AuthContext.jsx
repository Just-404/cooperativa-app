import { createContext, useContext, useEffect, useState } from 'react';
import {
  cambiarContrasena as cambiarContrasenaRequest,
  login as loginRequest,
} from '../features/auth/services/auth.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('usuario');
    const token = localStorage.getItem('token');
    if (stored && token) {
      setUser(JSON.parse(stored));
    }
    setIsReady(true);
  }, []);

  async function login(email, password) {
    const { token, usuario } = await loginRequest(email, password);
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
    setUser(usuario);
    return usuario;
  }

  async function cambiarContrasena(passwordGenerica, nuevaPassword, confirmarPassword) {
    const { usuario } = await cambiarContrasenaRequest(passwordGenerica, nuevaPassword, confirmarPassword);
    localStorage.setItem('usuario', JSON.stringify(usuario));
    setUser(usuario);
    return usuario;
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, cambiarContrasena, logout, isReady }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
