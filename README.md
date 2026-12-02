# Sabores

Proyecto full stack para **Aplicaciones Híbridas**, continuado a partir del primer parcial. La API administra el menú y el equipo de cocina; la aplicación React consume esa API y ofrece registro, inicio de sesión y herramientas de administración según el rol.

## Tecnologías

- **Backend:** Node.js, Express, MongoDB, bcryptjs, JSON Web Tokens y Zod.
- **Frontend:** React, Vite, React Router, Context API y Zod.

## Funcionalidades

- Consultar y filtrar platos, ver su detalle y consultar chefs.
- CRUD de platos y chefs desde la interfaz.
- Registro con contraseña hasheada y login mediante JWT.
- Validación de datos en el frontend y el backend.
- Rutas de administración protegidas en React y operaciones protegidas en la API.

### Roles

| Rol          | Uso                | Permisos                                                |
| ------------ | ------------------ | ------------------------------------------------------- |
| `user`       | Consumidor         | Consultar platos y chefs                                |
| `admin`      | Chef               | Consultar y administrar platos y chefs                  |
| `superadmin` | Equipo responsable | Lo mismo que `admin` y asignar los roles `user`/`admin` |

El registro público siempre crea usuarios `user`. El endpoint de asignación de roles no permite crear otros `superadmin`; el primer `superadmin` se configura manualmente en MongoDB.

## API

El backend escucha por defecto en `http://localhost:3333`.

### Usuarios y autenticación

```text
POST  /api/users          Registro; crea el rol user
POST  /api/users/login    Login; devuelve user y JWT
GET   /api/users          Lista usuarios públicos (requiere JWT de superadmin)
GET   /api/users/me       Devuelve el usuario actual y su rol actualizado
PATCH /api/users/:id/role Asigna user/admin (requiere JWT de superadmin)
```

En las peticiones protegidas enviar:

```http
Authorization: Bearer <token>
```

### Platos

```text
GET    /api/dishes
GET    /api/dishes/:id
POST   /api/dishes       (admin o superadmin)
PUT    /api/dishes/:id   (admin o superadmin)
DELETE /api/dishes/:id   (admin o superadmin)
```

Filtros disponibles:

```text
GET /api/dishes?section=pastas
GET /api/dishes?section=pastas&vegetarian=true
GET /api/dishes?typeOfDish=plato%20principal
```

### Chefs

```text
GET    /api/chefs
GET    /api/chefs/:id
GET    /api/chefs/:id/dishes
POST   /api/chefs       (admin o superadmin)
PUT    /api/chefs/:id   (admin o superadmin)
DELETE /api/chefs/:id   (admin o superadmin)
```

Las consultas `GET` son públicas. El resto de los endpoints de escritura requieren un token válido y un rol `admin` o `superadmin`.

## Requisitos

- Node.js y pnpm.
- MongoDB local o una instancia de MongoDB Atlas.

## Configuración e inicio

### Backend

```bash
cd backend
pnpm install
```

Copiar `backend/.env.example` a `backend/.env` y configurar la URL de MongoDB y un secreto JWT largo y aleatorio:

```env
PORT=3333
MONGODB_URI=<URL_DE_CONEXION>
DB_NAME=AH20232CP1
JWT_SECRET=<SECRETO_ALEATORIO_LARGO>
```

Iniciar la API:

```bash
pnpm dev
```

### Frontend

En otra terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

Vite sirve la aplicación y redirige `/api` al backend en `http://localhost:3333`.

## Primer superadmin

1. Registrarse desde la aplicación. La cuenta se crea como `user`.
2. En MongoDB, cambiar el rol de esa cuenta una única vez:

```javascript
db.usuarios.updateOne(
  { email: "responsable@example.com" },
  { $set: { role: "superadmin" } },
);
```

3. Volver a iniciar sesión para recibir un JWT con el nuevo rol.

Luego, un `superadmin` puede cambiar el rol de una cuenta existente enviando `PATCH /api/users/:id/role` con `{ "role": "admin" }` o `{ "role": "user" }` y su token Bearer.

También puede abrir `/users` desde la aplicación para ver las cuentas registradas y cambiar roles mediante una interfaz protegida. Un `superadmin` no puede cambiar su propio rol ni asignar el rol `superadmin` desde esta interfaz.

## Estructura

```text
.
├── backend/
│   ├── api/
│   │   ├── controllers/
│   │   └── routes/
│   ├── config/
│   ├── middlewares/
│   ├── schemas/
│   ├── services/
│   └── app.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── routes/
│       ├── schemas/
│       └── services/
├── clase_23/
├── CONSIGNAS_PARCIAL.md
└── README.md
```

Los archivos `.env` con credenciales no deben subirse al repositorio; se entregan por separado según la consigna.

## Autor

**Tito Valentín** — Aplicaciones Híbridas, segundo parcial, 2026.
