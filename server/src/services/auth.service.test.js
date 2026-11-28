jest.mock('../models', () => ({
  Usuario: {
    findByPk: jest.fn(),
  },
  Ticket: {
    create: jest.fn(),
  },
}));

const { Usuario, Ticket } = require('../models');
const { cambiarContrasena, recuperarContrasena } = require('./auth.service');

describe('cambio de contraseña temporal', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('actualiza la contraseña y elimina la marca de cambio pendiente', async () => {
    const usuario = {
      debeCambiarContrasena: true,
      compararPassword: jest.fn((password) => Promise.resolve(password === 'temporal')),
      update: jest.fn().mockResolvedValue(undefined),
    };
    Usuario.findByPk.mockResolvedValue(usuario);

    await cambiarContrasena('usuario-id', 'temporal', 'nueva-password', 'nueva-password');

    expect(usuario.update).toHaveBeenCalledWith({
      password: 'nueva-password',
      debeCambiarContrasena: false,
    });
  });

  it('rechaza una contraseña genérica incorrecta', async () => {
    const usuario = {
      debeCambiarContrasena: true,
      compararPassword: jest.fn().mockResolvedValue(false),
      update: jest.fn(),
    };
    Usuario.findByPk.mockResolvedValue(usuario);

    await expect(
      cambiarContrasena('usuario-id', 'incorrecta', 'nueva-password', 'nueva-password')
    ).rejects.toMatchObject({ status: 400, message: 'La contraseña genérica es incorrecta' });
    expect(usuario.update).not.toHaveBeenCalled();
  });

  it('rechaza reutilizar la contraseña genérica como nueva contraseña', async () => {
    const usuario = {
      debeCambiarContrasena: true,
      compararPassword: jest.fn().mockResolvedValue(true),
      update: jest.fn(),
    };
    Usuario.findByPk.mockResolvedValue(usuario);

    await expect(
      cambiarContrasena('usuario-id', 'temporal', 'temporal', 'temporal')
    ).rejects.toMatchObject({
      status: 400,
      message: 'La nueva contraseña debe ser diferente de la contraseña genérica',
    });
    expect(usuario.update).not.toHaveBeenCalled();
  });

  it('rechaza confirmaciones que no coinciden antes de consultar al usuario', async () => {
    await expect(
      cambiarContrasena('usuario-id', 'temporal', 'nueva-password', 'otra-password')
    ).rejects.toMatchObject({ status: 400, message: 'Las nuevas contraseñas no coinciden' });
    expect(Usuario.findByPk).not.toHaveBeenCalled();
  });

  it('devuelve los identificadores necesarios para auditar el ticket de recuperación', async () => {
    Usuario.findOne = jest.fn().mockResolvedValue({ id: 'usuario-1' });
    Ticket.create.mockResolvedValue({ id: 'ticket-1' });

    await expect(recuperarContrasena('usuario@example.com')).resolves.toMatchObject({
      ticketId: 'ticket-1',
      usuarioId: 'usuario-1',
    });
    expect(Ticket.create).toHaveBeenCalledWith(expect.objectContaining({
      usuarioId: 'usuario-1',
      tipo: 'forgot_password',
    }));
  });
});
