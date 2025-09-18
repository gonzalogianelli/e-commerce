fetch("https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/articulos")
  .then(response => response.json())
  .then(data => {
    const contenedor = document.getElementById("articulos");

    data.forEach(articulo => {
      const div = document.createElement("div");
      div.classList.add("col");

      div.innerHTML = `
        <div class="card" style="width: 18rem;">
          <img src="${articulo.imagenes.imagen1}" class="card-img-top img-click" alt="${articulo.nombre}" data-id="${articulo.id}">
          <div class="card-body">
            <h5 class="card-title">${articulo.nombre}</h5>
            <p class="card-text">Precio: ${articulo.precio}</p>
            <button class="btn btn-primary agregar-carrito">Agregar al carrito</button>
          </div>
        </div>
      `;

      contenedor.appendChild(div);

      const btnAgregar = div.querySelector(".agregar-carrito");

      btnAgregar.addEventListener("click", () => {
        fetch("https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito")
          .then(res => res.json())
          .then(carrito => {
            const productoExistente = carrito.find(p => p.nombre_producto === articulo.nombre);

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
                alert(`Cantidad de ${articulo.nombre} actualizada a ${nuevaCantidad}`);
              })
              .catch(error => {
                console.error("Error al actualizar producto:", error);
              });

            } else {
              const producto = {
                nombre_producto: articulo.nombre,
                precio_producto: articulo.precio,
                imagen_producto: articulo.imagenes.imagen1,
                cantidad_producto: 1
              };

              fetch("https://68b9e2326aaf059a5b59005f.mockapi.io/api/v1/carrito", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(producto)
              })
              .then(() => {
                alert(`${articulo.nombre} agregado al carrito`);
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
    });

    document.querySelectorAll(".img-click").forEach(img => {
      img.addEventListener("mousedown", event => {
        const id = img.getAttribute("data-id");
        localStorage.setItem("productoID", id);
        window.open("descripcion.html", "_blank");
      });
    });
  })
  .catch(error => {
    console.error("Error al cargar productos:", error);
  });

