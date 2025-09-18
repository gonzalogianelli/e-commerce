const id = localStorage.getItem("productoID");

if (!id) {
  console.error("No se encontró el ID del producto");
  document.getElementById("detalle").innerHTML = "<p>Producto no encontrado.</p>";
  throw new Error("ID inválido");
}

fetch(`https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/articulos/${id}`)
  .then(response => {
    if (!response.ok) {
      throw new Error("Producto no encontrado en la API");
    }
    return response.json();
  })
  .then(producto => {
    const detalle = document.getElementById("detalle");
    detalle.innerHTML = `
      <div class="card mx-auto" style="max-width: 300px;">
        <div id="carouselImagenes" class="carousel slide" data-bs-ride="carousel">
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img src="${producto.imagenes.imagen1}" class="d-block w-100" alt="Imagen 1">
            </div>
            <div class="carousel-item">
              <img src="${producto.imagenes.imagen2}" class="d-block w-100" alt="Imagen 2">
            </div>
            <div class="carousel-item">
              <img src="${producto.imagenes.imagen3}" class="d-block w-100" alt="Imagen 3">
            </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselImagenes" data-bs-slide="prev">
            <span class="carousel-control-prev-icon"></span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselImagenes" data-bs-slide="next">
            <span class="carousel-control-next-icon"></span>
          </button>
        </div>

        <div class="card-body">
          <h3 class="card-title mt-3">${producto.nombre}</h3>
          <p class="card-text"><strong>Precio:</strong> ${producto.precio}</p>
          <p class="card-text"><strong>Categoría:</strong> ${producto.categoria}</p>
          <p class="card-text">${producto.descripcion}</p>
          <a href="index.html" class="btn btn-secondary">Volver</a>
          <button class="btn btn-primary agregar-carrito">Agregar al carrito</button>
        </div>
      </div>
    `;

    const btnAgregar = document.querySelector(".agregar-carrito");

    btnAgregar.addEventListener("click", () => {
      fetch("https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito")
        .then(res => res.json())
        .then(carrito => {
          const productoExistente = carrito.find(p => p.nombre_producto === producto.nombre);

          if (productoExistente) {
            const nuevaCantidad = productoExistente.cantidad_producto + 1;

            fetch(`https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito/${productoExistente.id}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...productoExistente,
                cantidad_producto: nuevaCantidad
              })
            })
            .then(() => {
              alert(`Cantidad de ${producto.nombre} actualizada a ${nuevaCantidad}`);
            })
            .catch(error => {
              console.error("Error al actualizar producto:", error);
            });

          } else {
            const nuevoProducto = {
              nombre_producto: producto.nombre,
              precio_producto: producto.precio,
              imagen_producto: producto.imagenes.imagen1,
              cantidad_producto: 1
            };

            fetch("https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(nuevoProducto)
            })
            .then(() => {
              alert(`${producto.nombre} agregado al carrito`);
            })
            .catch(error => {
              console.error("Error al agregar producto:", error);
            });
          }
        })
        .catch(error => {
          console.error("Error al consultar el carrito:", error);
        });
    });
  })
  .catch(error => {
    console.error("Error al cargar el producto:", error);
    document.getElementById("detalle").innerHTML = "<p>Error al mostrar el producto.</p>";
  });

