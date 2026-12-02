function mostrarCarrito(){
    const carrito = obtenerCarrito();
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    if (carrito.length === 0){
        lista.innerHTML = "<p>Tu carrito está vacío.</p>";
    }

    for (let i = 0; i < carrito.length; i++){
        const item = carrito[i];

        lista.innerHTML += `
        <div class="item-carrito">
            <span>${item.nombre} x ${item.cantidad}</span>
            <span>${formatearPrecio(item.precio * item.cantidad)}</span>
            <button onclick="eliminarProducto(${item.id}); mostrarCarrito();">Quitar</button>
        </div>
        `;
    }

    document.getElementById("total-carrito").textContent = formatearPrecio(calcularTotal());
}

mostrarCarrito();