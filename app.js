let carrito = {};
let total = 0;

function agregar(nombre, precio) {
  if (!carrito[nombre]) {
    carrito[nombre] = { cantidad: 0, precio: precio };
  }

  carrito[nombre].cantidad++;
  total += precio;

  actualizarCarrito();
}

function actualizarCarrito() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (let item in carrito) {
    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";

    li.innerHTML = `
      ${item} x${carrito[item].cantidad}
      <span>
        $${carrito[item].cantidad * carrito[item].precio}
        <button class="btn btn-sm btn-danger ms-2" onclick="quitar('${item}')">❌</button>
      </span>
    `;

    lista.appendChild(li);
  }

  document.getElementById("total").textContent = total;
}

function quitar(item) {
  total -= carrito[item].precio;
  carrito[item].cantidad--;

  if (carrito[item].cantidad <= 0) {
    delete carrito[item];
  }

  actualizarCarrito();
}

function enviarPedido() {
  let nombre = document.getElementById("nombre").value || "Cliente";
  let hora = document.getElementById("hora").value || "Sin especificar";

  if (Object.keys(carrito).length === 0) {
    alert("Agrega algo al pedido");
    return;
  }

  let mensaje = `Hola, soy ${nombre}%0AQuiero pedir:%0A`;

  for (let item in carrito) {
    mensaje += `- ${item} x${carrito[item].cantidad}%0A`;
  }

  mensaje += `Total: $${total}%0A`;
  mensaje += `Paso a recoger a las: ${hora}`;

  let telefono = "5219613633099";

  window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
}

// PWA
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}