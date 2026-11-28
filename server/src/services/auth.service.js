const jwt = require('jsonwebtoken');
const { Usuario, Ticket } = require('../models');
const env = require('../config/env');

async function login(email, passwordPlano) {
  const usuario = await Usuario.findOne({ where: { email } });
  if (!usuario) {
    const err = new Error('Credenciales inválidas');
    err.status = 401;
    throw err;
  }

  const esValido = await usuario.compararPassword(passwordPlano);
  if (!esValido) {
    const err = new Error('Credenciales inválidas');
    err.status = 401;
    throw err;
  }

  if (!usuario.activo) {
    const err = new Error('El usuario está desactivado');
    err.status = 403;
    throw err;
  }

  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol, nombre: usuario.nombre },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );

  return { token, usuario };
}

async function cambiarContrasena(usuarioId, passwordGenerica, nuevaPassword, confirmarPassword) {
  if (nuevaPassword !== confirmarPassword) {
    const err = new Error('Las nuevas contraseñas no coinciden');
    err.status = 400;
    throw err;
  }

  const usuario = await Usuario.findByPk(usuarioId);
  if (!usuario) {
    const err = new Error('Usuario no encontrado');
    err.status = 404;
    throw err;
  }
  if (!usuario.debeCambiarContrasena) {
    const err = new Error('El usuario no tiene un cambio de contraseña pendiente');
    err.status = 409;
    throw err;
  }

  const passwordGenericaValida = await usuario.compararPassword(passwordGenerica);
  if (!passwordGenericaValida) {
    const err = new Error('La contraseña genérica es incorrecta');
    err.status = 400;
    throw err;
  }
  if (await usuario.compararPassword(nuevaPassword)) {
    const err = new Error('La nueva contraseña debe ser diferente de la contraseña genérica');
    err.status = 400;
    throw err;
  }

  await usuario.update({
    password: nuevaPassword,
    debeCambiarContrasena: false,
  });
  return usuario;
}

async function recuperarContrasena(email) {
  const usuario = await Usuario.findOne({ where: { email } });
  if (!usuario) {
    const err = new Error('El correo electrónico no está registrado');
    err.status = 400;
    throw err;
  }

  const ticket = await Ticket.create({
    usuarioId: usuario.id,
    tipo: 'forgot_password',
    titulo: 'Solicitud de recuperación de contraseña',
    descripcion: 'El usuario ha solicitado recuperar su contraseña. El administrador debe restablecerla.',
    estado: 'pending',
  });

  return {
    mensaje: 'Ticket para recuperar contraseña enviado con éxito',
    ticketId: ticket.id,
    usuarioId: usuario.id,
  };
}

module.exports = { login, cambiarContrasena, recuperarContrasena };
