# febrero-PDI 

El objetivo del proyecto es crear un frontend funcional que consuma un API de productos, permitiendo listar, crear, editar y borrar productos desde la interfaz.

## Backend
- Instalación de dependencias
Ejecutar en la carpeta raíz del proyecto:
 
npm install

- Configuración de la base de datos
Crear un archivo .env en la raíz del proyecto y configurar: 

DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=nombre_de_tu_bd
DB_PORT=3306
PORT=3000

Ajustar los datos según tu servidor de base de datos.

- Ejecutar el backend

npm start

Esto levantará el servidor en http://localhost:3000.

- Endpoints principales del API

GET /productos → Listar todos los productos

POST /productos → Crear un producto

PUT /productos/:id → Editar un producto por ID

DELETE /productos/:id → Borrar un producto por ID

## Frontend

- Abrir el frontend
Abrir el archivo client/index.html en el navegador.

- Funcionalidades del frontend

Listar productos en una tabla o lista

Formulario para crear un producto

Botón/función para editar un producto existente

Botón/función para borrar un producto

- Conexión con el API
El frontend usa fetch o axios para comunicarse con el backend:

fetch("http://localhost:3000/productos")
  .then(response => response.json())
  .then(data => console.log(data));

- Validaciones básicas

Campos obligatorios

Tipos de datos correctos (por ejemplo precio numérico)