// Carrito arranca vacío o carga lo que había en localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Función para actualizar la vista del carrito en pantalla
function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const total = document.getElementById('total-carrito');
    lista.innerHTML = '';
    let suma = 0;
    carrito.forEach((item, index) => {
        lista.innerHTML += `
            <li>
                ${item.nombre} - $${item.precio}
                <button class="boton-eliminar" data-index="${index}">x</button>
            </li>`;
        suma += parseFloat(item.precio);
    });
    total.textContent = suma.toFixed(2);
}

// Función para agregar al carrito
function agregarAlCarrito(nombre, precio, id) {
    carrito.push({ id: id, nombre: nombre, precio: precio });
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarCarrito();
    const mensaje = document.getElementById('mensaje-feedback');
    mensaje.style.display = 'block';
    setTimeout(() => { mensaje.style.display = 'none'; }, 2000);
}

// Vaciar carrito
document.getElementById('vaciar-carrito').addEventListener('click', function() {
    carrito = [];
    localStorage.removeItem('carrito');
    actualizarCarrito();
});

// Escuchar clicks
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('boton-ver')) {
        const nombre = event.target.getAttribute('data-nombre');
        const precio = event.target.getAttribute('data-precio');
        const id = event.target.getAttribute('data-id');
        agregarAlCarrito(nombre, precio, id);
    }
    if (event.target.classList.contains('boton-eliminar')) {
        const index = event.target.getAttribute('data-index');
        carrito.splice(index, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        actualizarCarrito();
    }
});

// Fetch productos
fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        const contenedor = document.getElementById('contenedor-articulos');
        const electronicos = Array.from(data).filter(producto => producto.category === 'electronics');
        electronicos.forEach(producto => {
            contenedor.innerHTML += `
                <article class="tarjeta-producto">
                    <img src="${producto.image}" alt="${producto.title}">
                    <h3>${producto.title}</h3>
                    <p class="descripcion">${producto.description}</p>
                    <p class="precio">$${producto.price}</p>
                    <button class="boton-ver" data-id="${producto.id}" data-nombre="${producto.title}" data-precio="${producto.price}">Agregar al carrito</button>
                </article>
            `;
        });
    })
    .catch(error => {
        console.log(error);
    });

// Validación formulario
document.getElementById('formulario-contacto').addEventListener('submit', function(event) {
    event.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    let valido = true;

    if (nombre === '') {
        document.getElementById('error-nombre').textContent = 'El nombre es obligatorio';
        valido = false;
    } else {
        document.getElementById('error-nombre').textContent = '';
    }

    if (email === '' || !email.includes('@') || !email.includes('.')) {
        document.getElementById('error-email').textContent = 'Ingresá un email válido';
        valido = false;
    } else {
        document.getElementById('error-email').textContent = '';
    }

    if (mensaje === '') {
        document.getElementById('error-mensaje').textContent = 'El mensaje no puede estar vacío';
        valido = false;
    } else {
        document.getElementById('error-mensaje').textContent = '';
    }

    if (valido) {
        event.target.submit();
    }
});

// Cargar carrito al iniciar
actualizarCarrito();