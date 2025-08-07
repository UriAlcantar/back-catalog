# Blog Explorer - Full Stack Application

Aplicación completa con backend en Node.js/Express/Sequelize y frontend en React/TypeScript/Tailwind CSS.

## 📁 Estructura del Proyecto

```
proyectos-react/
├── back/          # Backend API (Node.js + Express + Sequelize)
└── front/         # Frontend (React + TypeScript + Tailwind CSS)
```

## 🚀 Inicio Rápido

### 1. Configurar Backend

```bash
cd back
npm install
npm run reset-db
npm run seed-users
npm run seed-posts
npm run dev
```

### 2. Configurar Frontend

```bash
cd front
npm install
npm start
```

### 3. Acceder a la aplicación

- **Frontend:** http://localhost:3001 (React)
- **Backend API:** http://localhost:3000/api (Express)

## 🛠️ Tecnologías Utilizadas

### Backend (`/back`)
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **Sequelize** - ORM para PostgreSQL
- **PostgreSQL** - Base de datos
- **dotenv** - Variables de entorno
- **CORS** - Cross-origin resource sharing

### Frontend (`/front`)
- **React 18** - Framework de JavaScript
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utility-first
- **Axios** - Cliente HTTP para API
- **React Router** - Enrutamiento

## 📋 Funcionalidades

### Backend API
- ✅ **CRUD completo** para usuarios y posts
- ✅ **Relaciones** entre modelos (User ↔ Post)
- ✅ **Validaciones** de datos
- ✅ **Paginación** en consultas
- ✅ **Filtros** por estado de publicación
- ✅ **Scripts de seed** con datos de prueba
- ✅ **Manejo de errores** completo

### Frontend
- ✅ **Buscador de usuarios** con filtrado en tiempo real
- ✅ **Vista de posts** por usuario seleccionado
- ✅ **Filtros** para mostrar solo posts publicados
- ✅ **Paginación** en los posts
- ✅ **Diseño responsive** con Tailwind CSS
- ✅ **TypeScript** para type safety

## 🗄️ Base de Datos

### Usuarios de Prueba (10)
1. Juan Pérez (juan_perez)
2. María García (maria_garcia)
3. Carlos Rodríguez (carlos_rodriguez)
4. Ana López (ana_lopez)
5. Luis Martínez (luis_martinez)
6. Sofía Hernández (sofia_hernandez)
7. Diego González (diego_gonzalez)
8. Valentina Ruiz (valentina_ruiz)
9. Alejandro Torres (alejandro_torres)
10. Camila Vargas (camila_vargas)

### Posts de Prueba (15)
- 13 posts publicados
- 2 posts en borrador
- Variedad de temas: tecnología, cocina, viajes, música, arte, deportes, etc.

## 🔧 Scripts Disponibles

### Backend (`/back`)
```bash
npm run dev          # Desarrollo con nodemon
npm start            # Producción
npm run setup-db     # Configurar tablas
npm run reset-db     # Resetear base de datos
npm run seed-users   # Insertar usuarios de prueba
npm run seed-posts   # Insertar posts de prueba
```

### Frontend (`/front`)
```bash
npm start            # Desarrollo
npm run build        # Producción
npm test             # Tests
```

## 📡 API Endpoints

### Usuarios
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:id` - Obtener usuario por ID
- `POST /api/users` - Crear usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Posts
- `GET /api/posts` - Obtener todos los posts (con paginación)
- `GET /api/posts/:id` - Obtener post por ID
- `GET /api/posts/user/:userId` - Obtener posts por usuario
- `POST /api/posts` - Crear post
- `PUT /api/posts/:id` - Actualizar post
- `DELETE /api/posts/:id` - Eliminar post

## 🎨 Características del Frontend

### Buscador de Usuarios
- **Búsqueda en tiempo real** por nombre, username o email
- **Tarjetas de usuario** con información completa
- **Estados visuales** (activo/inactivo)
- **Diseño responsive** (grid adaptativo)

### Vista de Posts
- **Información del usuario** seleccionado
- **Filtro de posts** (publicados/todos)
- **Paginación** de resultados
- **Fechas formateadas** en español
- **Estados de posts** (publicado/borrador)

## 🔒 Configuración

### Variables de Entorno (Backend)
Crear archivo `.env` en `/back`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp
DB_USER=postgres
DB_PASSWORD=admin
PORT=3000
NODE_ENV=development
```

### Base de Datos
- **PostgreSQL** debe estar instalado y ejecutándose
- **Base de datos** `myapp` debe existir
- **Scripts automáticos** crean las tablas y datos de prueba

## 🚀 Despliegue

### Backend
```bash
cd back
npm install
npm run setup-db
npm start
```

### Frontend
```bash
cd front
npm install
npm run build
# Servir archivos estáticos desde /build
```

## 📝 Notas Importantes

- **Puertos:** Backend usa puerto 3000, Frontend usa puerto 3001
- **CORS:** Configurado en backend para permitir conexiones del frontend
- **Base de datos:** PostgreSQL requerido
- **Datos de prueba:** Incluidos automáticamente con los scripts de seed
- **TypeScript:** Configurado en frontend para type safety
- **Tailwind CSS:** Configurado para estilos utility-first

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. 