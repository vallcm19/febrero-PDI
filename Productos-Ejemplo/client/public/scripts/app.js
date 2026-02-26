console.log("app.js cargado en CREAR");

const API = "http://localhost:3000/productos";

async function cargarProductos() {
  const res = await fetch(API);
  const data = await res.json();

  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  data.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>${p.descripcion || ""}</td>
      <td>${p.precio}</td>
      <td>${p.stock}</td>
      <td>
        <a href="productos/editar.html?id=${p.id}">Editar</a>
        <button onclick="eliminar(${p.id})">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}
async function crearProducto(e) {
  console.log("crearProducto se está ejecutando");
  e.preventDefault();
  const f = e.target;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: f.nombre.value,
      descripcion: f.descripcion.value,
      precio: f.precio.value,
      stock: f.stock.value
    })
  });

  location.href = "../index.html";
}

async function cargarProductoEditar() {
  const id = new URLSearchParams(location.search).get("id");
  const res = await fetch(`${API}/${id}`);
  const p = await res.json();

  document.getElementById("id").value = p.id;
  document.getElementById("nombre").value = p.nombre;
  document.getElementById("descripcion").value = p.descripcion || "";
  document.getElementById("precio").value = p.precio;
  document.getElementById("stock").value = p.stock;
}

async function actualizarProducto(e) {
  e.preventDefault();
  const f = e.target;
  const id = f.id.value;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: f.nombre.value,
      descripcion: f.descripcion.value,
      precio: f.precio.value,
      stock: f.stock.value
    })
  });

  location.href = "../index.html";
}

async function eliminar(id) {
  if (!confirm("¿Eliminar producto?")) return;
  await fetch(`${API}/${id}`, { method: "DELETE" });
  cargarProductos();
}

async function mostrarProducto() {
  const id = new URLSearchParams(location.search).get("id");
  const res = await fetch(`${API}/${id}`);
  const p = await res.json();

  document.getElementById("detalle").innerHTML = `
    <p><strong>ID:</strong> ${p.id}</p>
    <p><strong>Nombre:</strong> ${p.nombre}</p>
    <p><strong>Descripción:</strong> ${p.descripcion}</p>
    <p><strong>Precio:</strong> ${p.precio}</p>
    <p><strong>Stock:</strong> ${p.stock}</p>
  `;
}
