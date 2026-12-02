const { sequelize, Usuario, TipoPrestamo } = require('./models');
const env = require('./config/env');
const configuracion = require('./services/configuracion.service');

async function seed() {
  if (!env.admin.password || env.admin.password.length < 8) {
    throw new Error('ADMIN_PASSWORD debe definirse y tener al menos 8 caracteres.');
  }

  try {
    await sequelize.sync({ alter: env.nodeEnv !== 'production' });
    await configuracion.inicializar();

    const [admin, adminCreado] = await Usuario.findOrCreate({
      where: { email: env.admin.email },
      defaults: {
        nombre: env.admin.name,
        password: env.admin.password,
        rol: 'administrador',
        activo: true,
        debeCambiarContrasena: true,
      },
    });

    if (admin.rol !== 'administrador') {
      throw new Error(`El correo ${env.admin.email} ya existe y no pertenece a un administrador.`);
    }
    console.log(`Usuario administrador ${adminCreado ? 'creado' : 'ya existente'}: ${admin.email}`);

    const tipos = [
      { nombre: 'Préstamo personal', tasaInteresAnual: 18, plazoMaximoMeses: 24, montoMinimo: 5000, montoMaximo: 150000 },
      { nombre: 'Préstamo hipotecario', tasaInteresAnual: 10, plazoMaximoMeses: 180, montoMinimo: 200000, montoMaximo: 3000000 },
      { nombre: 'Préstamo comercial', tasaInteresAnual: 14, plazoMaximoMeses: 60, montoMinimo: 50000, montoMaximo: 1000000 },
    ];

    for (const tipo of tipos) {
      await TipoPrestamo.findOrCreate({ where: { nombre: tipo.nombre }, defaults: tipo });
    }
    console.log('Catálogo de tipos de préstamo verificado/creado.');
  } finally {
    await sequelize.close();
  }
}

if (require.main === module) {
  seed().catch((err) => {
    console.error('Error en el seed:', err);
    process.exit(1);
  });
}

module.exports = seed;
