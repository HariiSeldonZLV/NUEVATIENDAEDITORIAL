// Cargar carrito desde localStorage o crear uno vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// =====================
// AGREGAR AL CARRITO
// =====================
function agregarCarrito(id, nombre, precio) {
  let item = carrito.find(p => p.id === id);

  if (item) {
    item.cantidad++;
  } else {
    carrito.push({
      id: id,
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });
  }

  guardarCarrito();
  alert("Libro agregado al carrito 🛒");
}

// =====================
// MOSTRAR EN carro.html
// =====================
function mostrarCarrito() {
  let contenedor = document.getElementById("listaCarrito");
  let totalSpan = document.getElementById("total");

  // Si no estamos en carro.html, salir
  if (!contenedor || !totalSpan) return;

  contenedor.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted">
          Tu carrito está vacío 🛒
        </td>
      </tr>
    `;
    totalSpan.textContent = "$0";
    return;
  }

  carrito.forEach((p, i) => {
    let subtotal = p.precio * p.cantidad;
    total += subtotal;

    contenedor.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>$${p.precio}</td>
        <td>${p.cantidad}</td>
        <td>$${subtotal}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="eliminar(${i})">X</button>
        </td>
      </tr>
    `;
  });

  totalSpan.textContent = "$" + total;
}

// =====================
// ELIMINAR ITEM
// =====================
function eliminar(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// =====================
// VACIAR CARRITO
// =====================
function vaciar() {
  if (!confirm("¿Seguro que deseas vaciar el carrito?")) return;

  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}

// =====================
// AUTO MOSTRAR SI EXISTE LA TABLA
// =====================
document.addEventListener("DOMContentLoaded", () => {
  mostrarCarrito();
});
