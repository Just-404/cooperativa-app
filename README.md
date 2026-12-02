# Sistema de Gestión de Cooperativa de Ahorros y Préstamos

Sistema web para que una cooperativa administre digitalmente a sus socios, cuentas de
ahorro, operaciones financieras y préstamos.

Basado en el documento `docs/Alcance_del_proyecto.docx`.

## Stack tecnológico (limitado a lo autorizado)

- **Frontend:** React + Vite, React Router, Axios
- **Backend:** Node.js + Express, dotenv, cors
- **Base de datos:** PostgreSQL vía Sequelize
- **Seguridad:** JSON Web Tokens (jsonwebtoken), bcryptjs, express-validator
- **Desarrollo:** nodemon

## Estructura del proyecto

```
cooperativa-app/
├── client/                         # Frontend en React (Vite)
│   ├── .env.example
│   └── src/
│       ├── components/             # common/, layout/
│       ├── context/
│       ├── features/               # admin/, aprobacion/, auditoria/, auth/,
│       │                            # configuracion/, cuentas-ahorro/, cuotas-pagos/,
│       │                            # desembolso/, evaluacion/, prestamos/, reportes/,
│       │                            # scoring/, socios/, transacciones/, usuarios-roles/
│       ├── hooks/
│       ├── img/
│       ├── routes/
│       ├── services/
│       ├── styles/                 # base/, components/, features/, pages/, utilities/
│       └── utils/
├── server/                         # Backend en Node/Express
│   ├── .env.example
│   ├── migrations/
│   ├── scripts/
│   └── src/
│       ├── config/                 # configuración y conexión Sequelize/PostgreSQL
│       ├── controllers/
│       ├── middlewares/            # autenticación, roles, auditoría y validación
│       ├── models/                 # modelos Sequelize
│       ├── routes/
│       ├── services/               # lógica de negocio
│       └── utils/
├── docs/
├── docker-compose.yml
└── README.md
```

## Módulos (según el alcance del proyecto)

1. Gestión de socios
2. Gestión de cuentas de ahorro
3. Depósitos y retiros
4. Solicitudes de préstamos
5. Evaluación de préstamos
6. Aprobación
7. Desembolso
8. Cuotas e intereses
9. Pagos y mora
10. Usuarios y roles
11. Auditoría
12. Reportes
13. Scoring crediticio

## Cómo empezar

### 1. Preparar PostgreSQL

Inicia PostgreSQL y crea la base de datos configurada en `server/.env` (por defecto,
`cooperativa_db`). Por ejemplo, desde `psql`:

```sql
CREATE DATABASE cooperativa_db;
```

### 2. Backend

Desde la raíz del proyecto, copia y completa la configuración:

```powershell
Copy-Item server\.env.example server\.env
```

Configura `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD` para tu instalación
de PostgreSQL. `JWT_SECRET` debe ser una clave aleatoria larga. Puedes cambiar
`ADMIN_NAME`, `ADMIN_EMAIL` y `ADMIN_PASSWORD`; sus valores predeterminados son para
desarrollo local y no deben usarse en producción. En producción, define `ADMIN_PASSWORD`
explícitamente con al menos ocho caracteres.

Luego ejecuta:

```bash
cd server
npm install
npm run seed
npm run dev
```

El seed sincroniza las tablas, inicializa la configuración y crea el administrador y el
catálogo de tipos de préstamo si aún no existen. Se puede ejecutar más de una vez: no
borra datos ni restablece la contraseña de un administrador existente. El primer arranque
del servidor también sincroniza las tablas con los modelos Sequelize en desarrollo.

**Usuario administrador inicial** (creado por `npm run seed`):
- Email: `admin@cooperativa.com`
- Contraseña: `Admin123!`

Al iniciar sesión por primera vez, el sistema exige cambiar esa contraseña.

### 3. Frontend

En otra terminal, desde la raíz del proyecto:

```bash
cd client
```

Copia la configuración y ejecuta el cliente:

```powershell
Copy-Item .env.example .env
```

```bash
npm install
npm run dev
```

## GUIA DE USO PARA EL BACKEND: 

### EDITAR UN INFORMACIÓN DE UN SOCIO: 
Método: PUT
URL: http://localhost:4000/api/socios/IdDelSocio
Body: 
{
  "nombre": "Socio",
  "apellido": "De Prueba Perez",
  "documento": "00112345678",
  "email": "prueba.actualizado@example.com",
  "telefono": "8095551234",
  "direccion": "Santiago de los Caballeros",
  "estado": "activo"
}

Un body con la data a cambiar. 

Respuesta del servidor: 

{
    "id": "f7780184-e07c-4479-9c78-27b4e858a545",
    "nombre": "Socio",
    "apellido": "De Prueba Perez",
    "documento": "00112345678",
    "email": "prueba.actualizado@example.com",
    "telefono": "8095551234",
    "direccion": "Santiago de los Caballeros",
    "fechaNacimiento": "2004-07-23",
    "fechaIngreso": "2026-10-18",
    "estado": "activo",
    "createdAt": "2026-10-18T16:10:52.433Z",
    "updatedAt": "2026-10-18T16:38:00.432Z",
    "cuentas": [],
    "prestamos": []
}

### DELETE DE UN SOCIO: 
Método: DELETE
http://localhost:4000/api/socios/IdDelSocio
Respuesta del servidor: 
{
    "mensaje": "Socio eliminado correctamente",
    "id": "f7780184-e07c-4479-9c78-27b4e858a545"
}
