# API REST con Node.js, Sequelize y MySQL

Proyecto de ejemplo desarrollado con Node.js y Express para el taller de ORM Sequelize.

## Tecnologías utilizadas
- Node.js
- Express
- Sequelize ORM
- MySQL
- Nodemon

## Arquitectura
El proyecto sigue una **arquitectura MVC reducida**, separando:
- Routes
- Controllers
- Controllers Base
- Services

## AutoCRUD
El proyecto incluye un archivo `autocrud.js` que genera automáticamente:
- Rutas
- Controladores
- Controladores base
- Servicios

a partir de los modelos Sequelize existentes.

## Funcionamiento
1. Crear una tabla en MySQL
2. Crear su modelo en la carpeta `models`
3. Ejecutar:
```bash
node autocrud.js
