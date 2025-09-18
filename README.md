
Este proyecto simula una tienda online básica, desarrollada con HTML, CSS, Bootstrap y JavaScript. Utiliza [MockAPI](https://mockapi.io) como backend para gestionar productos y el carrito de compras.

---

## 🧭 Flujo de navegación

1. El usuario entra a la **página principal (`index.html`)** y ve una grilla de productos disponibles.
2. Al hacer clic en la imagen de un producto, se guarda su ID en `localStorage` y se abre la **descripción detallada (`descripcion.html`)** en una nueva pestaña.
3. Desde cualquiera de las vistas (inicio o descripción), el usuario puede **agregar productos al carrito**.
4. En la **vista del carrito (`carrito.html`)**, el usuario puede:
   - Ver todos los productos agregados.
   - Sumar o restar cantidades.
   - Eliminar productos.
   - Finalizar la compra.
5. Al finalizar la compra, se muestra el total y se vacía el carrito correctamente.

---

## 📁 Archivos y funcionalidades

### `index.html` + `index.js`
- Muestra todos los productos disponibles desde la API simulada.
- Cada producto incluye:
  - Imagen principal.
  - Nombre y precio.
  - Botón para agregar al carrito.
- Al hacer clic en la imagen:
  - Se guarda el ID del producto en `localStorage`.
  - Se abre `descripcion.html` en una nueva pestaña.
- El botón “Agregar al carrito”:
  - Consulta el carrito actual.
  - Si el producto ya existe, actualiza su cantidad con un `PUT`.
  - Si no existe, lo agrega con un `POST`.
- Todo se maneja con `.then()` y `.catch()` para evitar `async/await`.

---

### `descripcion.html` + `descripcion.js`
- Muestra el detalle completo del producto seleccionado.
- Usa el ID guardado en `localStorage` para hacer un `GET` a la API.
- Renderiza:
  - Carrusel con tres imágenes.
  - Nombre, precio, categoría y descripción.
  - Botón para volver al inicio.
  - Botón para agregar al carrito.
- El botón “Agregar al carrito” reutiliza la misma lógica que en `index.js`.

---

### `carrito.html` + `carrito.js`
- Muestra todos los productos agregados al carrito.
- Calcula el subtotal por producto y el total general.
- Permite:
  - **Sumar unidades** con `PUT`.
  - **Restar unidades** (y eliminar si la cantidad llega a 0).
  - **Eliminar directamente** un producto con `DELETE`.
- El botón “Finalizar Compra”:
  - Muestra el total con `alert()`.
  - Elimina todos los productos del carrito usando `Promise.all()` y `.then(res => res.json())` para asegurar que se borren correctamente.
  - Recarga la vista para mostrar el carrito vacío.
- También incluye lógica para mostrar un mensaje si el carrito está vacío y aplicar estilos con clases como `carrito-vacio`.

---

## 🛠️ Tecnologías utilizadas

- HTML, CSS, Bootstrap
- JavaScript (sin `async/await`, usando `.then()` y `.catch()`)
- MockAPI para simular el backend
- `localStorage` para pasar datos entre páginas

---



