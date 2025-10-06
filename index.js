// index.js
import fs from "fs";
import fetch from "node-fetch";

const filePath = "./productos.json";

// Cargar productos locales
const cargarProductos = () => {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

// Guardar productos locales
const guardarProductos = (productos) => {
  fs.writeFileSync(filePath, JSON.stringify(productos, null, 2), "utf-8");
};

// Destructuring de los argumentos
const [,, method, resource, ...args] = process.argv;

const productos = cargarProductos();

const main = async () => {
  // GET productos o producto por ID
  if (method === "GET") {
    let id;
    if (resource.startsWith("products/")) {
      id = Number(resource.split("/")[1]);
    }

    if (resource === "products" && args[0] && !isNaN(args[0])) {
      id = Number(args[0]);
    }

    if (id) {
      const producto = productos.find(p => p.id === id);
      if (producto) {
        console.log(`Producto encontrado:`);
        console.log(`ID: ${producto.id} | ${producto.title} — Precio: $${producto.price} | Categoría: ${producto.category}`);
        console.log(`Descripción: ${producto.description}`);
      } else {
        console.log(`No se encontró el producto con ID ${id}.`);
      }
    } else if (resource === "products") {
      console.log("Lista de productos de Ropa & Accesorios:");
      productos.forEach(p => {
        console.log(`ID: ${p.id} | ${p.title} — Precio: $${p.price} | Categoría: ${p.category}`);
      });
    } else if (resource === "api") {
      // Fetch de FakeStore API
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        console.log("Productos obtenidos desde FakeStore API:");
        data.slice(0, 10).forEach(p => {
          console.log(`ID: ${p.id} | ${p.title} — Precio: $${p.price} | Categoría: ${p.category}`);
        });
      } catch (error) {
        console.error("Error al obtener datos de FakeStore API:", error.message);
      }
    }
  }

  // POST para agregar producto
  else if (method === "POST" && resource === "products") {
    const [title, price, category] = args;
    if (!title || !price || !category) {
      console.log("Uso correcto: npm run start POST products <title> <price> <category>");
      return;
    }

    const datosProducto = { title, price: Number(price), category };
    // Uso de spread para crear nuevo producto
    const nuevoProducto = {
      id: productos.length ? Math.max(...productos.map(p => p.id)) + 1 : 1,
      ...datosProducto,
      description: `Nuevo producto: ${title} de la categoría ${category}`,
      image: "https://fakestoreapi.com/img/default.jpg"
    };

    productos.push(nuevoProducto);
    guardarProductos(productos);

    console.log("Producto agregado exitosamente:");
    console.log(`ID: ${nuevoProducto.id} | ${nuevoProducto.title} — Precio: $${nuevoProducto.price} | Categoría: ${nuevoProducto.category}`);
  }

  // DELETE para eliminar producto por ID
  else if (method === "DELETE" && resource.startsWith("products/")) {
    const id = Number(resource.split("/")[1]);
    const index = productos.findIndex(p => p.id === id);
    if (index !== -1) {
      const [eliminado] = productos.splice(index, 1);
      guardarProductos(productos);
      console.log("Producto eliminado correctamente:");
      console.log(`ID: ${eliminado.id} | ${eliminado.title} — Precio: $${eliminado.price} | Categoría: ${eliminado.category}`);
    } else {
      console.log(`No se encontró el producto con ID ${id}`);
    }
  }

  // Comando no reconocido
  else {
    console.log(`Comando no reconocido. Ejemplos:
  - npm run start GET products
  - npm run start GET products/3
  - npm run start POST products Remera 300 remeras
  - npm run start DELETE products/5
  - npm run start GET api`);
  }
};

main();
