# Management API - Node.js Server

API REST para gestión de complejos deportivos construida con Node.js, Express, Sequelize y PostgreSQL.

## Requisitos Previos

- Node.js 18+
- PostgreSQL 14+
- npm o yarn

## Instalación

1. Instalar dependencias:

```bash
cd server
npm install
```

2. Configurar variables de entorno:

```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

3. Crear la base de datos en PostgreSQL:

```sql
CREATE DATABASE management_db;
```

4. Iniciar el servidor:

```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Estructura del Proyecto

```
server/
├── src/
│   ├── config/
│   │   └── database.js        # Configuración de Sequelize
│   ├── controllers/           # Controladores de cada entidad
│   ├── middlewares/           # Middlewares de auth y validación
│   ├── models/                # Modelos de Sequelize
│   ├── routes/                # Definición de rutas
│   └── index.js               # Entry point
├── .env                       # Variables de entorno
├── .env.example               # Ejemplo de variables
├── .gitignore
├── package.json
└── README.md
```

## Endpoints

### Auth

- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/forgot-password` - Recuperar contraseña
- `POST /api/auth/reset-password` - Restablecer contraseña

### Users

- `GET /api/users` - Listar usuarios (Admin/Manager)
- `GET /api/users/:id` - Obtener usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario (Admin)

### Employees

- `GET /api/employees` - Listar empleados
- `GET /api/employees/:id` - Obtener empleado
- `POST /api/employees` - Crear empleado (Admin/Manager)
- `PUT /api/employees/:id` - Actualizar empleado (Admin/Manager)
- `DELETE /api/employees/:id` - Desactivar empleado (Admin)

### Customers

- `GET /api/customers` - Listar clientes
- `GET /api/customers/:id` - Obtener cliente
- `POST /api/customers` - Crear cliente
- `PUT /api/customers/:id` - Actualizar cliente
- `DELETE /api/customers/:id` - Desactivar cliente (Admin/Manager)

### Complexes

- `GET /api/complexes` - Listar complejos
- `GET /api/complexes/:id` - Obtener complejo
- `POST /api/complexes` - Crear complejo (Admin)
- `PUT /api/complexes/:id` - Actualizar complejo (Admin/Manager)
- `DELETE /api/complexes/:id` - Eliminar complejo (Admin)

### Memberships

- `GET /api/memberships` - Listar membresías
- `GET /api/memberships/:id` - Obtener membresía
- `GET /api/memberships/customer/:customerId` - Membresías por cliente
- `POST /api/memberships` - Crear membresía
- `PUT /api/memberships/:id` - Actualizar membresía (Admin/Manager)
- `DELETE /api/memberships/:id` - Eliminar membresía (Admin)

### Attendances

- `GET /api/attendances` - Listar asistencias
- `GET /api/attendances/:id` - Obtener asistencia
- `GET /api/attendances/customer/:customerId` - Asistencias por cliente
- `GET /api/attendances/complex/:complexId` - Asistencias por complejo
- `POST /api/attendances` - Registrar asistencia
- `DELETE /api/attendances/:id` - Eliminar asistencia

### Workout Sessions

- `GET /api/workout-sessions` - Listar sesiones
- `GET /api/workout-sessions/:id` - Obtener sesión
- `GET /api/workout-sessions/complex/:complexId` - Sesiones por complejo
- `POST /api/workout-sessions` - Crear sesión (Admin/Manager)
- `PUT /api/workout-sessions/:id` - Actualizar sesión (Admin/Manager)
- `DELETE /api/workout-sessions/:id` - Eliminar sesión (Admin/Manager)

## Variables de Entorno

| Variable       | Descripción                | Default               |
| -------------- | -------------------------- | --------------------- |
| PORT           | Puerto del servidor        | 3000                  |
| NODE_ENV       | Entorno                    | development           |
| DB_HOST        | Host de PostgreSQL         | localhost             |
| DB_PORT        | Puerto de PostgreSQL       | 5432                  |
| DB_NAME        | Nombre de la BD            | management_db         |
| DB_USER        | Usuario de BD              | postgres              |
| DB_PASSWORD    | Contraseña de BD           | -                     |
| JWT_SECRET     | Secreto para JWT           | -                     |
| JWT_EXPIRES_IN | Expiración de JWT          | 24h                   |
| CORS_ORIGIN    | Origen permitido para CORS | http://localhost:5173 |

## Roles de Usuario

- **ADMIN**: Acceso total
- **MANAGER**: Gestión de empleados y clientes
- **EMPLOYEE**: Operaciones básicas
- **USER**: Acceso limitado

## Scripts

```bash
npm start          # Iniciar en producción
npm run dev        # Iniciar con nodemon (desarrollo)
npm run db:migrate # Ejecutar migraciones
npm run db:seed    # Ejecutar seeders
```
