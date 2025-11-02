# TP Final - Gestión de Categorías

## Descripción
Este proyecto es un sistema web para la **gestión de categorías**, desarrollado con React en el frontend y Node.js + Express en el backend, con base de datos MongoDB. Permite **crear, leer, actualizar y eliminar categorías** y sirve como base para un sistema de inventario o gestión de contenidos.  

---

## Esquema de la Base de Datos
Base de datos MongoDB: `tpfinal`  
Colección principal: `categorias`  

Ejemplo de documento en la colección `categorias`:

```json
{
  "_id": "64f6d0b1c9f1a3a123456789",
  "nombre": "Electrónica",
  "descripcion": "",
  "__v": 0
}
Tecnologías Utilizadas

Frontend: React, JavaScript, HTML, CSS

Backend: Node.js, Express

Base de Datos: MongoDB (Atlas)

Autenticación: JWT (para login)

Otras: Fetch API para consumo de endpoints

Instrucciones para Correr el Proyecto

1- Clonar el repositorio:
git clone <URL_DEL_REPO>
cd <NOMBRE_DEL_PROYECTO>
2- Crear archivo .env basado en .env.example con tus credenciales:
MONGO_URI=<tu_mongo_uri>
PORT=5000
JWT_SECRET=<tu_jwt_secret>
3- Instalar dependencias backend:
npm install
4- Instalar dependencias frontend (si el frontend está en carpeta separada client/):
cd client
npm install
5- Ejecutar backend:
npm start
6- Ejecutar frontend:
npm run dev
# o npm start si usas CRA
7- Abrir en el navegador:
http://localhost:3000


Endpoints Disponibles
Categorías (CRUD)
Método	Ruta	Descripción
GET	/api/categorias	Obtener todas las categorías
POST	/api/categorias	Crear una nueva categoría
PUT	/api/categorias/:id	Actualizar categoría por ID
DELETE	/api/categorias/:id	Eliminar categoría por ID
Login (Autenticación)
Método	Ruta	Descripción
POST	/api/auth	Login con email y password

Ejemplos de Datos Mock para POST
Crear Categoría
{
  "nombre": "Electrónica",
  "descripcion": "Dispositivos y gadgets"
}
Crear Usuario (si hay login)
{
  "email": "usuario@correo.com",
  "password": "123456"
}
