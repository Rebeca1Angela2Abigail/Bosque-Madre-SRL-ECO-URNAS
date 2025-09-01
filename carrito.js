let productosEnCarrito = localStorage.getItem("productos-en-carrito"); 
productosEnCarrito = JSON.parse(productosEnCarrito) || [];

const contenedorCarritoVacio = document.querySelector("#carrito-vacio");
const contenedorCarritoProductos = document.querySelector("#carrito-productos");
const contendorCarritoAccciones = document.querySelector("#carrito-acciones");
const contenedorCarritoComprado = document.querySelector("#carrito-comprado");
let botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
const botonVaciar = document.querySelector("#carrito-acciones-vaciar");
const contenedorTotal = document.querySelector("#total");
const botonComprar = document.querySelector("#carrito-acciones-comprar");

function cargarProductosCarrito() {
    if (productosEnCarrito.length > 0) {
        contenedorCarritoVacio.classList.add("disabled");
        contenedorCarritoProductos.classList.remove("disabled");
        contendorCarritoAccciones.classList.remove("disabled");
        contenedorCarritoComprado.classList.add("disabled");

        contenedorCarritoProductos.innerHTML = "";

        productosEnCarrito.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("carrito-producto");
            div.innerHTML = `
                <img class="carrito-producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">   
                <div class="carrito-producto-titulo">
                    <small>Producto</small>
                    <h3>${producto.titulo}</h3>
                </div>            
                <div class="carrito-producto-cantidad">
                    <small>Cantidad</small>
                    <p>${producto.cantidad}</p>
                </div>       
                <div class="carrito-producto-precio">
                    <small>Precio</small>
                    <p>${producto.precio}</p>
                </div>   
                <div class="carrito-producto-subtotal">
                    <small>Subtotal</small>
                    <p>${producto.precio * producto.cantidad}</p>
                </div>       
                <button class="carrito-producto-eliminar" id="${producto.id}" ><i class="bi bi-trash-fill"></i></button>
            `;
            contenedorCarritoProductos.append(div);
        });

    } else {
        contenedorCarritoVacio.classList.remove("disabled");
        contenedorCarritoProductos.classList.add("disabled");
        contendorCarritoAccciones.classList.add("disabled");
        contenedorCarritoComprado.classList.add("disabled");
    }

    actualizarBotonesEliminar();
    actualizarTotal();
}

cargarProductosCarrito();

function actualizarBotonesEliminar() {
    botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", eliminarDelCarrito);
    });
}

function eliminarDelCarrito(e) { 
    const idBoton = parseInt(e.currentTarget.id);
    const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
    productosEnCarrito.splice(index, 1);
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    cargarProductosCarrito();
}

botonVaciar.addEventListener("click", () => {
    productosEnCarrito.length = 0;
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    cargarProductosCarrito();
});

function actualizarTotal() {
    const totalCalculado = productosEnCarrito.reduce((acc, producto) => acc + (producto.precio * producto.cantidad), 0);
    contenedorTotal.innerText = `$${totalCalculado}`;
}

// ==== EMAILJS Y MODAL ====

// Inicializar EmailJS solo una vez
(function() {
    emailjs.init("CAOkoSpr4Bi2Pd1sQ"); 
})();

document.addEventListener("DOMContentLoaded", () => {
    const btnComprar = document.querySelector("#carrito-acciones-comprar");
    const modalFormulario = document.querySelector("#modal-formulario");
    const formCompra = document.querySelector("#formulario-compra");

    // Abrir modal
    btnComprar.addEventListener("click", () => {
        modalFormulario.classList.remove("disabled");
    });

    // Enviar formulario
    formCompra.addEventListener("submit", function(e) {
        e.preventDefault();

        const datosFormulario = {
            nombre: formCompra.nombre.value,
            email: formCompra.email.value,
            cuit: formCompra.cuit.value,
            direccion: formCompra.direccion.value,
            forma_pago: formCompra.forma_pago.value,
            carrito: productosEnCarrito.map(p => `${p.titulo} x${p.cantidad}`).join(", "),
            total: productosEnCarrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0)
        };

        emailjs.send("service_7py2zbv", "template_fvtgebn", datosFormulario)
        .then(() => {
            alert("Pedido enviado correctamente. ¡Gracias por tu compra!");
            modalFormulario.classList.add("disabled");

            productosEnCarrito.length = 0;
            localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
            cargarProductosCarrito();

            contenedorCarritoVacio.classList.add("disabled");
            contenedorCarritoComprado.classList.remove("disabled");

        }, (error) => {
            console.error("Error al enviar", error);
            alert("Hubo un error al enviar el pedido.");
        });
    });
});
