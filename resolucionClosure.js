try {
  const miCarrito = crearCarritoDeCompras("user123");
  miCarrito.agregarItem("prod01", "Libro JS", 25.99, 2);
  miCarrito.agregarItem("prod02", "Mouse Ergonómico", 45.50);
  miCarrito.agregarItem("prod01", "Libro JS", 25.99, 1); // Actualiza cantidad
  console.log(miCarrito.listarItems());
  // Debería listar:
  // Carrito de user123 (Total: $123.47):
  // - Libro JS (ID: prod01) x 3 @ $25.99 c/u
  // - Mouse Ergonómico (ID: prod02) x 1 @ $45.50 c/u

  console.log("Total:", miCarrito.obtenerTotal().toFixed(2)); // 123.47

  miCarrito.removerItem("prod01", 1); // Remueve 1 Libro JS
  console.log(miCarrito.listarItems());
  // Debería listar Libro JS x 2

  miCarrito.removerItem("prod02"); // Remueve todo el Mouse
  console.log(miCarrito.listarItems());
  
  console.log(miCarrito.items); // Debería ser undefined
  miCarrito.vaciarCarrito();      // El carrito ha sido vaciado.
  console.log(miCarrito.listarItems()); // El carrito está vacío.

  const carritoError = crearCarritoDeCompras(); // Lanzaría error

} catch (e) {
  console.error("Error con el carrito:", e.message);
}

function crearCarritoDeCompras(idUsuario) {

    let idU= idUsuario; // Esta variable es "privada" para el exterior
    let items = []; // Array de objetos { productoId, nombre, precio, cantidad }
    let fechaCreacion = Date.now();

    //TAMBIEN VALE if (!idUsuario) { // NO ES LO MISMO QUE idUsuario===""
    if(idUsuario === undefined){
        throw new Error("Intento de crear carrito sin dueño");
    }

    return {

        agregarItem: function(productoId, nombre, precio, cantidad = 1) {

            if (!productoId || !nombre || typeof precio !== 'number' || precio <= 0 || typeof cantidad !== 'number' || cantidad <= 0) {
                console.error("Datos de ítem inválidos.");
                return false;
            }
            const existente = items.find(item => item.productoId === productoId);
            if (existente) {
                existente.cantidad += cantidad;
            } else {
                items.push({ productoId, nombre, precio, cantidad });
            }
            console.log(`${cantidad} x ${nombre} agregado(s)/actualizado(s) al carrito.`);
            return true;
            

        },

        removerItem: function(productoId, cantidadARemover = Infinity) {

            const itemIndex = items.findIndex(item => item.productoId === productoId);
            if (itemIndex === -1) {
                console.warn(`El producto con ID ${productoId} no se encuentra en el carrito.`);
                return false;
            }
            
            const item = items[itemIndex];
            if (cantidadARemover >= item.cantidad) {
                items.splice(itemIndex, 1);
                console.log(`Producto ${item.nombre} completamente removido del carrito.`);
            } else {
                item.cantidad -= cantidadARemover;
                console.log(`${cantidadARemover} unidades de ${item.nombre} removidas. Quedan: ${item.cantidad}`);
            }
            return true;

        },
        obtenerTotal: function() {
            return items.reduce((total, item) => total + (item.precio * item.cantidad), 0);
        },
        listarItems: function() {
            if (items.length === 0) {
                return "El carrito está vacío.";
            }
            let listado = `Carrito de ${idUsuario} (Total: $${this.obtenerTotal().toFixed(2)}):\n`;
            items.forEach(item => {
                    listado += `- ${item.nombre} (ID: ${item.productoId}) x ${item.cantidad} @ $${item.precio.toFixed(2)} c/u\n`;
                });
            return listado;
        },
        vaciarCarrito: function() {
            items = [];
            console.log("El carrito ha sido vaciado.");
        }
    };
}