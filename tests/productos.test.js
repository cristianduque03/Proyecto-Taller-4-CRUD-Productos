const {
  productos,
  crearProducto,
  obtenerProducto,
  obtenerProductos,
  actualizarProducto,
  eliminarProducto
} = require("../src/productos");

beforeEach(() => {
  productos.length = 0;
});

// CREAR
describe("Crear Producto", () => {
  test("Debe crear un producto correctamente", () => {
    const producto = crearProducto({
      id: 1,
      nombre: "Mouse",
      descripcion: "Mouse inalámbrico",
      precio: 50000,
      cantidad: 10
    });

    expect(producto.id).toBe(1);
    expect(productos.length).toBe(1);
  });

  test("Debe dar error al crear un producto con un ID existente", () => {
    crearProducto({ id: 1, nombre: "Mouse" });

    expect(() => {
      crearProducto({ id: 1, nombre: "Teclado" });
    }).toThrow("El producto con este ID ya existe.");
  });
});

// OBTENER POR ID
describe("Obtener Producto por ID", () => {
  test("Debe obtener un producto existente", () => {
    crearProducto({ id: 1, nombre: "Monitor" });

    const producto = obtenerProducto(1);
    expect(producto.nombre).toBe("Monitor");
  });

  test("Debe dar error cuando el producto no existe", () => {
    expect(() => {
      obtenerProducto(99);
    }).toThrow("Producto no encontrado.");
  });
});

// OBTENER TODOS
describe("Obtener todos los productos", () => {
  test("Debe retornar todos los productos", () => {
    crearProducto({ id: 1, nombre: "Mouse" });
    crearProducto({ id: 2, nombre: "Teclado" });

    const lista = obtenerProductos();
    expect(lista.length).toBe(2);
  });
});

// ACTUALIZAR
describe("Actualizar Producto", () => {
  test("Debe actualizar un producto existente", () => {
    crearProducto({ id: 1, nombre: "Mouse", precio: 50000 });

    const actualizado = actualizarProducto(1, { precio: 60000 });

    expect(actualizado.precio).toBe(60000);
  });

  test("Debe dar error al actualizar un producto inexistente", () => {
    expect(() => {
      actualizarProducto(99, { precio: 10000 });
    }).toThrow("No se puede actualizar: producto no existe.");
  });
});

// ELIMINAR
describe("Eliminar Producto", () => {
  test("Debe eliminar un producto existente", () => {
    crearProducto({ id: 1, nombre: "Mouse" });

    const eliminado = eliminarProducto(1);

    expect(eliminado.id).toBe(1);
    expect(productos.length).toBe(0);
  });

  test("Debe dar error al intentar eliminar un producto inexistente", () => {
    expect(() => {
      eliminarProducto(50);
    }).toThrow("No se puede eliminar: producto no existe.");
  });
});
