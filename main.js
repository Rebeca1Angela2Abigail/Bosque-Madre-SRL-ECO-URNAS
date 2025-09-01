const productos = [
  {
    id: 1,
    titulo: "Eco-urna Ombú",
    precio: 130000,
    imagen: "planta 1.jpeg"
  },
  {
    id: 2,
    titulo: "Eco-urna Ibira Pita",
    precio: 175000,
    imagen: "planta 2.jpeg"
  },
  {
    id: 3,
    titulo: "Eco-urna Cedro Misionero",
    precio: 130000,
    imagen: "planta 3.jpeg"
  },
  {
    id: 4,
    titulo: "Eco-urna Ceibo",
    precio: 135000,
    imagen: "planta 4.jpeg"
  },
  {
    id: 5,
    titulo: "Eco-urna Timbo",
    precio: 140000,
    imagen: "planta 5.jpeg"
  },
  {
    id: 6,
    titulo: "Eco-urna Lapacho rosado",
    precio: 180000,
    imagen: "planta 6.jpeg"
  },
  {
    id: 7,
    titulo: "Eco-urna Jaracanda Mimosifolia",
    precio: 120000,
    imagen: "planta 7.jpeg"
  },
  {
    id: 8,
    titulo: "Eco-urna Sauce Criollo",
    precio: 130000,
    imagen: "planta 8.jpeg"
  }
];


const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton.categoria");
const numeroCarrito = document.querySelector("#numero-carrito"); 
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {

  contenedorProductos.innerHTML = "";

  productosElegidos.forEach(producto => {

    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
      <div class="producto-detalles">
          <h3 class="producto-titulo">${producto.titulo}</h3>
          <p class="producto-precio">${producto.precio}</p>
          <button class="producto-agregar" id="${producto.id}">agregar</button>
      </div>
    `;

    contenedorProductos.append(div);
  })

  actualizarBotonesAgregar();

}

cargarProductos(productos);



function actualizarBotonesAgregar() {
  botonesAgregar = document.querySelectorAll(".producto-agregar");

  botonesAgregar.forEach(boton => {
    boton.addEventListener("click", agregarAlCarrito);
  });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
     actualizarNumerito();
} else {
    productosEnCarrito = [];
}

function agregarAlCarrito(e) {

  const idBoton = parseInt(e.currentTarget.id);
  const productoAgregado = productos.find(producto => producto.id === idBoton);

  if(productosEnCarrito.some(producto => producto.id === idBoton)) {
    const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
    productosEnCarrito[index].cantidad++;
  } else {
    productoAgregado.cantidad = 1;
    productosEnCarrito.push(productoAgregado);
  }

  actualizarNumerito();
  
  localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
  let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
  numerito.innerText = nuevoNumerito;
}

