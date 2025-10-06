Pre-Entrega Node.js – Tienda de Ropa & Accesorios

Este proyecto es una app de terminal en Node.js para gestionar productos de una tienda de ropa y accesorios. Permite listar, consultar, agregar y eliminar productos de manera local, y también consultar productos de la FakeStore API.

Funcionalidades

Listar productos:

npm run start GET products


Consultar producto por ID:

npm run start GET products/<id>


Agregar un producto:

npm run start POST products <titulo> <precio> <categoria>


Eliminar un producto por ID:

npm run start DELETE products/<id>


Consultar productos desde FakeStore API:

npm run start GET api

Características Técnicas

Node.js con módulos ES6 (type: "module")

Manejo de datos en archivo productos.json (persistencia local)

Uso de process.argv para capturar comandos

Uso de destructuring y spread para manipulación de datos

Funciones claras y modulares para CRUD de productos

Cómo clonar y ejecutar
# Clonar repositorio
git clone https://github.com/ridermanriquecueto/pre-intregaNjs.git
cd pre-intregaNjs

# Instalar dependencias
npm install

# Ejecutar la app
npm run start GET products