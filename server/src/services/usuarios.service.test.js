jest.mock('../models', () => ({
  Usuario: {
    findByPk: jest.fn(),
  },
}));

const { Usuario } = require('../models');
const { actualizar } = require('./usuarios.service');

describe('actualizar usuario', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('marca el cambio obligatorio al asignar una contraseña genérica', async () => {
    const usuario = {
      activo: true,
      rol: 'cajero',
      update: jest.fn().mockResolvedValue(undefined),
    };
    Usuario.findByPk.mockResolvedValue(usuario);

    await actualizar('usuario-id', {
      nombre: 'Usuario',
      email: 'usuario@example.com',
      password: 'genérica',
      rol: 'cajero',
    });

    expect(usuario.update).toHaveBeenCalledWith(expect.objectContaining({
      password: 'genérica',
      debeCambiarContrasena: true,
    }));
  });

  it('no modifica la contraseña ni la marca si se deja en blanco', async () => {
    const usuario = {
      activo: true,
      rol: 'cajero',
      update: jest.fn().mockResolvedValue(undefined),
    };
    Usuario.findByPk.mockResolvedValue(usuario);

    await actualizar('usuario-id', {
      nombre: 'Usuario',
      email: 'usuario@example.com',
      password: '',
      rol: 'cajero',
    });

    expect(usuario.update).toHaveBeenCalledWith({
      nombre: 'Usuario',
      email: 'usuario@example.com',
      rol: 'cajero',
    });
  });
});
