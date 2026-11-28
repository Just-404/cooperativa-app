const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { Usuario } = require('../models');

// Verifica el JWT enviado en el header Authorization: Bearer <token>
// y adjunta el usuario decodificado a req.user
async function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: { message: 'Token no proporcionado' } });
  }

  const token = header.split(' ')[1];

  try {
    req.user = jwt.verify(token, env.jwt.secret);
    const usuario = await Usuario.findByPk(req.user.id);
    if (!usuario) {
      return res.status(401).json({ error: { message: 'Usuario no encontrado' } });
    }
    const esCambioContrasena = req.baseUrl.endsWith('/auth') && req.path === '/cambiar-contrasena';
    if (usuario.debeCambiarContrasena && !esCambioContrasena) {
      return res.status(403).json({
        error: { message: 'Debes cambiar tu contraseña antes de continuar' },
      });
    }
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: { message: 'Token inválido o expirado' } });
    }
    next(err);
  }
}

module.exports = authMiddleware;
