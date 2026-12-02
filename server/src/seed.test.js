jest.mock('./models', () => ({
  sequelize: {
    sync: jest.fn(),
    close: jest.fn(),
  },
  Usuario: {
    findOrCreate: jest.fn(),
  },
  TipoPrestamo: {
    findOrCreate: jest.fn(),
  },
}));

jest.mock('./config/env', () => ({
  nodeEnv: 'development',
  admin: {
    name: 'Administrador',
    email: 'admin@cooperativa.com',
    password: 'Admin123!',
  },
}));

jest.mock('./services/configuracion.service', () => ({
  inicializar: jest.fn(),
}));

const { sequelize, Usuario, TipoPrestamo } = require('./models');
const env = require('./config/env');
const seed = require('./seed');

describe('seed', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    env.admin.password = 'Admin123!';
    Usuario.findOrCreate.mockResolvedValue([
      { email: 'admin@cooperativa.com', rol: 'administrador' },
      true,
    ]);
  });

  it('creates the initial admin and catalog without dropping existing tables', async () => {
    await seed();

    expect(sequelize.sync).toHaveBeenCalledWith({ alter: true });
    expect(Usuario.findOrCreate).toHaveBeenCalledWith({
      where: { email: 'admin@cooperativa.com' },
      defaults: {
        nombre: 'Administrador',
        password: 'Admin123!',
        rol: 'administrador',
        activo: true,
        debeCambiarContrasena: true,
      },
    });
    expect(TipoPrestamo.findOrCreate).toHaveBeenCalledTimes(3);
    expect(sequelize.close).toHaveBeenCalled();
  });

  it('does not continue if the configured admin email belongs to another role', async () => {
    Usuario.findOrCreate.mockResolvedValue([
      { email: 'admin@cooperativa.com', rol: 'cajero' },
      false,
    ]);

    await expect(seed()).rejects.toThrow(
      'El correo admin@cooperativa.com ya existe y no pertenece a un administrador.'
    );
    expect(TipoPrestamo.findOrCreate).not.toHaveBeenCalled();
    expect(sequelize.close).toHaveBeenCalled();
  });

  it('rejects an initial password shorter than the user password minimum', async () => {
    env.admin.password = 'short';

    await expect(seed()).rejects.toThrow(
      'ADMIN_PASSWORD debe definirse y tener al menos 8 caracteres.'
    );
    expect(sequelize.sync).not.toHaveBeenCalled();
  });
});
