const urlCarrito = "https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito";

// Función para renderizar el carrito
async function cargarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  try {
    const res = await fetch(urlCarrito);
    const productos = await res.json();

    if (productos.length === 0) {
      contenedor.innerHTML = `<p class="text-center text-muted">Tu carrito está vacío </p>`;
      contenedor.classList.add("carrito-vacio");
      return;
    }

    contenedor.classList.remove("carrito-vacio");

    let totalCarrito = 0;

    productos.forEach(prod => {
      const precioLimpio = Number(prod.precio_producto.replace(/\./g, ""));
      const subtotal = precioLimpio * prod.cantidad_producto;
      totalCarrito += subtotal;

      const div = document.createElement("div");
      div.classList.add("col-md-4");

      div.innerHTML = `
        <div class="card h-100 shadow-sm">
          <img src="${prod.imagen_producto}" class="card-img-top" alt="${prod.nombre_producto}">
          <div class="card-body">
            <h5 class="card-title">${prod.nombre_producto}</h5>
            <p class="card-text">Precio unitario: $${precioLimpio.toLocaleString("es-AR")}</p>
            <p class="card-text"><strong>Subtotal: $${subtotal.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</strong></p>
            <div class="d-flex justify-content-between">
              <button class="btn btn-warning btn-sm restar" data-id="${prod.id}">-</button> 
              <p class="card-text">Cantidad: <strong>${prod.cantidad_producto}</strong></p>
              <button class="btn btn-success btn-sm sumar" data-id="${prod.id}">+</button>
              <button class="btn btn-danger btn-sm eliminar" data-id="${prod.id}">Eliminar</button>
            </div>
          </div>
        </div>
      `;

      contenedor.appendChild(div);
    });

    const divTotal = document.createElement("div");
    divTotal.classList.add("col-12", "mt-4", "text-center");
    divTotal.innerHTML = `
      <h3>Total del carrito: $${totalCarrito.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</h3>
      <button id="finalizarCompra" class="btn btn-primary mt-3">Finalizar Compra</button>
    `;
    contenedor.appendChild(divTotal);

    document.getElementById("finalizarCompra").addEventListener("click", async () => {
      alert(`¡Compra finalizada con éxito! Total: $${totalCarrito.toLocaleString("es-AR", { minimumFractionDigits: 2 })}`);

      for (const prod of productos) {
        await fetch(`${urlCarrito}/${prod.id}`, { method: "DELETE" });
      }

      cargarCarrito();
    });

    document.querySelectorAll(".sumar").forEach(boton => {
      boton.addEventListener("click", async (e) => {
        const id = e.target.getAttribute("data-id");
        const producto = productos.find(p => p.id === id);

        await fetch(`${urlCarrito}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...producto,
            cantidad_producto: producto.cantidad_producto + 1
          })
        });

        cargarCarrito();
      });
    });

    document.querySelectorAll(".restar").forEach(boton => {
      boton.addEventListener("click", async (e) => {
        const id = e.target.getAttribute("data-id");
        const producto = productos.find(p => p.id === id);

        if (producto.cantidad_producto > 1) {
          await fetch(`${urlCarrito}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...producto,
              cantidad_producto: producto.cantidad_producto - 1
            })
          });
        } else {
          await fetch(`${urlCarrito}/${id}`, { method: "DELETE" });
        }

        cargarCarrito();
      });
    });

    document.querySelectorAll(".eliminar").forEach(boton => {
      boton.addEventListener("click", async (e) => {
        const id = e.target.getAttribute("data-id");

        await fetch(`${urlCarrito}/${id}`, { method: "DELETE" });
        cargarCarrito();
      });
    });

  } catch (error) {
    console.error("Error cargando el carrito:", error);
  }
}

cargarCarrito();

