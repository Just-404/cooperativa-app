require('dotenv').config();

const nodeEnv = process.env.NODE_ENV || 'development';

module.exports = {
  port: process.env.PORT || 4000,
  nodeEnv,
  db: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  },
  admin: {
    name: process.env.ADMIN_NAME || 'Administrador',
    email: process.env.ADMIN_EMAIL || 'admin@cooperativa.com',
    password: process.env.ADMIN_PASSWORD || (nodeEnv === 'production' ? undefined : 'Admin123!'),
  },
};
