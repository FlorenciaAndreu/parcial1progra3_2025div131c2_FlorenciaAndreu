/* Florencia Belen Andreu
Descripción:
- Creamos un array de 13 objetos 'frutas' (id, nombre, precio, ruta).
- Al iniciar (init) se:
    1) crea objeto 'alumno' con datos (dni,nombre,apellido) y se imprime en nav y consola (backticks).
    2) se renderizan los productos dinamicamente en el DOM.
    3) se carga el carrito desde localStorage (si existe) y se renderiza.
- Funciones principales:
    - renderProductos(): crea las cards con estructura pedida.
    - filtrarProductos(): filtra al escribir en el input.
    - agregarAlCarrito(id): agrega la fruta al carrito (por id).
    - mostrarCarrito(): renderiza los items del carrito con la estructura <li class="bloque-item">...
    - eliminarProducto(index): elimina item por índice y actualiza localStorage.
    - vaciarCarrito(): vacía por completo.
    - Se actualiza contador en header y el total en el footer.
 */


//EJERCICIO 1: Creacion de array de 13 frutas (id, nombre, precio, ruta)

const frutas = [
    { id: 1, nombre: "arandano", precio: 5000, ruta: "img/arandano.jpg" },
    { id: 2, nombre: "banana", precio: 1000, ruta: "img/banana.jpg" },
    { id: 3, nombre: "frambuesa", precio: 4000, ruta: "img/frambuesa.png" },
    { id: 4, nombre: "frutilla", precio: 3000, ruta: "img/frutilla.jpg" },
    { id: 5, nombre: "kiwi", precio: 2000, ruta: "img/kiwi.jpg" },
    { id: 6, nombre: "mandarina", precio: 800, ruta: "img/mandarina.jpg" },
    { id: 7, nombre: "manzana", precio: 1500, ruta: "img/manzana.jpg" },
    { id: 8, nombre: "naranja", precio: 9000, ruta: "img/naranja.jpg" },
    { id: 9, nombre: "pera", precio: 2500, ruta: "img/pera.jpg" },
    { id: 10, nombre: "anana", precio: 3000, ruta: "img/anana.jpg" },
    { id: 11, nombre: "pomelo-amarillo", precio: 2000, ruta: "img/pomelo-amarillo.jpg" },
    { id: 12, nombre: "pomelo-rojo", precio: 2000, ruta: "img/pomelo-rojo.jpg" },
    { id: 13, nombre: "sandia", precio: 600, ruta: "img/sandia.jpg" }
];

// VARIABLES GLOBALES
let carrito = []; 
const productosContainer = document.getElementById("productos-container");
const filtroInput = document.getElementById("filtro-input");
const carritoList = document.getElementById("carrito-list");
const totalCarritoSpan = document.getElementById("total-carrito");
const carritoCount = document.getElementById("carrito-count");
const botonOrdenNombre = document.getElementById("orden-nombre");
const botonOrdenPrecio = document.getElementById("orden-precio");
const vaciarBtn = document.getElementById("vaciar-carrito");

// INICIALIZADOR (init)
function init() {
  // EJERCICIO 2: crear objeto alumno e imprimir en nav y consola usando backticks
    const alumno = { dni: "42200216", nombre: "Florencia", apellido: "Andreu" };
    // Imprimir en consola con backticks
    console.log(`Datos Alumno: DNI: ${alumno.dni} - Nombre: ${alumno.nombre} ${alumno.apellido}`);
    // Imprimir nombre y apellido en el <nav>
    const alumnoSpan = document.getElementById("alumno-nombre");
    if (alumnoSpan) alumnoSpan.textContent = `${alumno.nombre} ${alumno.apellido}`;

    // Cargar carrito desde localStorage (EJERCICIO 6)
    const carritoGuardado = JSON.parse(localStorage.getItem("miCarritoFrutas"));
    if (Array.isArray(carritoGuardado) && carritoGuardado.length > 0) {
        carrito = carritoGuardado;
    } else {
        carrito = [];
    }

  // Mostrar productos en pantalla (EJERCICIO 3)
    renderProductos(frutas);

  // Mostrar carrito si hay productos (EJERCICIO 6)
    mostrarCarrito();

  // Event listeners para filtro (EJERCICIO 4) y botones de orden (EJERCICIO 8)
    filtroInput.addEventListener("input", filtrarProductos);
    botonOrdenNombre.addEventListener("click", () => {
        const copia = [...frutas].sort((a,b) => a.nombre.localeCompare(b.nombre));
        renderProductos(copia);
    });
    botonOrdenPrecio.addEventListener("click", () => {
        const copia = [...frutas].sort((a,b) => a.precio - b.precio);
        renderProductos(copia);
    });

  // Vaciar carrito (EJERCICIO 9)
    vaciarBtn.addEventListener("click", vaciarCarrito);
}

/* EJERCICIO 3: renderProductos(), Imprime en pantalla los productos del array */

function renderProductos(listaProductos) {
    productosContainer.innerHTML = "";

    listaProductos.forEach(prod => {
        const div = document.createElement("div");
        div.className = "card-producto";
        div.innerHTML = `
        <img src="${prod.ruta}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>$${prod.precio}</p>
        <button data-id="${prod.id}">Agregar al carrito</button>
        `;
        productosContainer.appendChild(div);

        // asociar evento al botón creado
        const btn = div.querySelector("button");
        btn.addEventListener("click", () => {
        agregarAlCarrito(prod.id);
        });
    });
    }

/* EJERCICIO 4: Filtra los productos al escribir en un input */
/*Filtra productos por nombre segun el valor del input */
function filtrarProductos() {
    const texto = filtroInput.value.trim().toLowerCase();
    const filtrados = frutas.filter(f => f.nombre.toLowerCase().includes(texto));
    renderProductos(filtrados);
}


/* EJERCICIO 5: carrito
- agregar producto (por id)
- mostrarCarrito() 
- eliminarProducto()
*/

/* Agrega una fruta al carrito (por id), se registra en localStorage y se actualiza la vista.*/
function agregarAlCarrito(idProducto) {
    const producto = frutas.find(f => f.id === idProducto);
    if (!producto) return;
    // agrega copia del objeto para no mutar original
    carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio });
    // persistir
    localStorage.setItem("miCarritoFrutas", JSON.stringify(carrito));
    // mostrar en consola 
    console.log("Carrito ahora:", carrito);
    // actualizar 
    mostrarCarrito();
}

/*Renderiza el carrito en pantalla*/
function mostrarCarrito() {
    carritoList.innerHTML = "";

    carrito.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "bloque-item";
        li.innerHTML = `
        <p class="nombre-item">${item.nombre} - $${item.precio}</p>
        <button class="boton-eliminar" data-index="${idx}">Eliminar</button>
        `;
        carritoList.appendChild(li);
    });

  // asociar eventos a botones de eliminar 
    document.querySelectorAll(".boton-eliminar").forEach(btn => {
        btn.addEventListener("click", (e) => {
        const index = parseInt(e.target.getAttribute("data-index"), 10);
        eliminarProducto(index);
        });
    });

  // actualizar contador y total (EJERCICIO 7)
    actualizarContador();
    actualizarTotal();

  // persistir en localStorage (EJERCICIO 6)
    localStorage.setItem("miCarritoFrutas", JSON.stringify(carrito));
}

/*Elimina un producto del carrito por su índice*/
function eliminarProducto(index) {
    if (index >= 0 && index < carrito.length) {
        carrito.splice(index, 1);
        localStorage.setItem("miCarritoFrutas", JSON.stringify(carrito));
        mostrarCarrito();
    }
}


/* EJERCICIO 7: contador y total */
/*Actualiza el contador visible en el header y si es 0 limpia el carrito*/
function actualizarContador() {
    const cantidad = carrito.length;
    carritoCount.textContent = `Carrito: ${cantidad} ${cantidad === 1 ? "producto" : "productos"}`;
}

/* Actualiza el total del carrito en el footer a la derecha */
function actualizarTotal() {
    const total = carrito.reduce((acc, item) => acc + item.precio, 0);
    totalCarritoSpan.textContent = total;
}


/* EJERCICIO 9: Vaciar carrito */
/* Vacía todo el carrito */
function vaciarCarrito() {
    carrito = [];
    localStorage.setItem("miCarritoFrutas", JSON.stringify(carrito));
    mostrarCarrito();
}

/* EJECUCION INICIAL */
init();
