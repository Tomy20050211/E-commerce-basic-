const productos = [
    {
        id: 1,
        titulo: "Figura Mitsuri",
        imagen: "./img/figura-00.jpg",
        precio: 260000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 2,
        titulo: "Figura Uraraka",
        imagen: "./img/figura-01.jpg",
        precio: 310000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 3,
        titulo: "Figura Tomioka",
        imagen: "./img/figura-02.jpg",
        precio: 170000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 4,
        titulo: "Figura Rengoku",
        imagen: "./img/figura-03.jpg",
        precio: 280000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 5,
        titulo: "Figura Naruto",
        imagen: "./img/figura-04.jpg",
        precio: 250000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 6,
        titulo: "Figura Power",
        imagen: "./img/figura-05.jpg",
        precio: 340000,
        categoria: { id: "figuras", nombre: "Figuras" }
    },
    {
        id: 7,
        titulo: "La Fuerza de un Pilar",
        imagen: "./img/manga-00.jpg",
        precio: 150000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 8,
        titulo: "Hacía el Infierno",
        imagen: "./img/manga-01.jpg",
        precio: 120000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 9,
        titulo: "La Rueda del Destino",
        imagen: "./img/manga-02.jpg",
        precio: 130000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 10,
        titulo: "El secreto del Mangekyō...",
        imagen: "./img/manga-03.jpg",
        precio: 160000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 11,
        titulo: "¡¡La elección de Jiraiya!!",
        imagen: "./img/manga-04.jpg",
        precio: 110000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 12,
        titulo: "Grietas",
        imagen: "./img/manga-05.jpg",
        precio: 140000,
        categoria: { id: "mangas", nombre: "Mangas" }
    },
    {
        id: 13,
        titulo: "Camisa Choso",
        imagen: "./img/camisa-00.jpg",
        precio: 40000,
        categoria: { id: "camisas", nombre: "Camisas" }
    },
    {
        id: 14,
        titulo: "Camisa Itachi",
        imagen: "./img/camisa-01.jpg",
        precio: 40000,
        categoria: { id: "camisas", nombre: "Camisas" }
    },
    {
        id: 15,
        titulo: "Camisa Hanako",
        imagen: "./img/camisa-02.jpg",
        precio: 40000,
        categoria: { id: "camisas", nombre: "Camisas" }
    }
];

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector(".numerito");

function cargarProductos(productosElegidos) {
    contenedorProductos.innerHTML = "";

    productosElegidos.forEach((producto, index) => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.style.opacity = "0";
        div.style.transform = "translateY(20px)";
        div.style.transition = "opacity 0.5s ease, transform 0.5s ease";

        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio.toLocaleString()}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>`;

        contenedorProductos.append(div);

        setTimeout(() => {
            div.style.opacity = "1";
            div.style.transform = "translateY(0)";
        }, index * 100); 
    })

    actualizarBotonesAgregar();
}

cargarProductos(productos);

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos"
            cargarProductos(productos);
        }
    })
});

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}

let productosEnCarrito = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}

function guardarEnStorage() {
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function agregarAlCarrito(e) {
    const idBoton = parseInt(e.currentTarget.id);
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if (productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        const nuevoProducto = { ...productoAgregado, cantidad: 1 };
        productosEnCarrito.push(nuevoProducto);
    }

    actualizarNumerito();
    guardarEnStorage();

    const boton = e.currentTarget;
    const textoOriginal = boton.innerText;
    boton.innerText = "¡Agregado!";
    boton.disabled = true;
    
    setTimeout(() => {
        boton.innerText = textoOriginal;
        boton.disabled = false;
    }, 1000);
}

actualizarNumerito();