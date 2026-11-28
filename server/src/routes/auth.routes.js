const { Router } = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const auditoria = require('../middlewares/auditoria.middleware');

const router = Router();

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email inválido'),
    body('password').notEmpty().withMessage('La contraseña es requerida'),
  ],
  validate,
  controller.login
);

router.patch(
  '/cambiar-contrasena',
  auth,
  [
    body('passwordGenerica').isString().notEmpty().withMessage('La contraseña genérica es requerida'),
    body('nuevaPassword')
      .isString().isLength({ min: 8 })
      .withMessage('La nueva contraseña debe tener al menos 8 caracteres'),
    body('confirmarPassword')
      .isString().notEmpty().withMessage('La confirmación de contraseña es requerida'),
  ],
  validate,
  auditoria('cambiar_contrasena', 'usuario', (req) => req.user.id),
  controller.cambiarContrasena
);

router.post(
  '/recuperar-contrasena',
  [
    body('email').isEmail().withMessage('Email inválido'),
  ],
  validate,
  auditoria('crear_ticket', 'ticket'),
  controller.recuperarContrasena
);

module.exports = router;
