// Almacenamiento en memoria
let productos = [];

// Crear producto
function crearProducto(producto) {
  const existe = productos.find(p => p.id === producto.id);

  if (existe) {
    throw new Error("El producto con este ID ya existe.");
  }

  productos.push(producto);
  return producto;
}

// Obtener un producto por ID
function obtenerProducto(id) {
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    throw new Error("Producto no encontrado.");
  }

  return producto;
}

// Obtener todos los productos
function obtenerProductos() {
  return productos;
}

// Actualizar producto
function actualizarProducto(id, nuevosDatos) {
  const indice = productos.findIndex(p => p.id === id);

  if (indice === -1) {
    throw new Error("No se puede actualizar: producto no existe.");
  }

  productos[indice] = {
    ...productos[indice],
    ...nuevosDatos
  };

  return productos[indice];
}

// Eliminar producto
function eliminarProducto(id) {
  const indice = productos.findIndex(p => p.id === id);

  if (indice === -1) {
    throw new Error("No se puede eliminar: producto no existe.");
  }

  const eliminado = productos[indice];
  productos.splice(indice, 1);

  return eliminado;
}

module.exports = {
  productos,
  crearProducto,
  obtenerProducto,
  obtenerProductos,
  actualizarProducto,
  eliminarProducto
};
