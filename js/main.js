// =========================
// IMAGENES DE LOS PROYECTOS
// =========================

const galerias = {

    "gestion-comercial": [
        "dashboard.webp",
        "login.webp",
        "nueva-venta.webp",
        "factura.webp",
        "impresion-factura.webp",
        "resumen-ventas.webp",
        "historial-ventas.webp",
        "nueva-compra.webp",
        "clientes.webp",
        "gestion-articulos.webp",
        "productos.webp",
        "categorias.webp",
        "marcas.webp",
        "stock.webp",
        "proveedores.webp",
        "historial-compras.webp"
    ],

    "catalogo-productos": [
        "listado-productos.webp",
        "alta-producto.webp",
        "modificar-producto.webp",
        "detalle-producto.webp",
        "gestion-imagenes.webp"
    ],

    "gestion-clientes": [
        "listado-clientes.webp",
        "login.webp",
        "alta-cliente.webp"
    ],

    "dragonball": [
        "combate.webp",
        "menu-principal.webp",
        "inicio-combate.webp",
        "derrota.webp",
        "menu-pausa.webp"
    ],

    "plazos-fijos": [
        "resultados.webp",
        "formulario.webp"
    ],

    "contactos-android": [
        "formulario-contacto.webp",
        "selector-fecha.webp",
        "listado-contactos.webp",
        "detalle-contacto.webp",
        "listado-vacio.webp"
    ]

};


// =========================
// CREAR CARRUSEL
// =========================

function crearCarrusel(imagen) {

    // Obtener el proyecto y sus imagenes

    const proyecto = imagen.dataset.galeria;
    const fotos = galerias[proyecto];

    if (!fotos || fotos.length === 0) {
        return;
    }

    const ruta = "assets/img/proyectos/" + proyecto + "/";
    const nombreProyecto = imagen.alt;

    let indice = 0;


    // Crear contenedor del carrusel

    const carrusel = document.createElement("div");

    carrusel.className = "carrusel-proyecto";

    imagen.before(carrusel);
    carrusel.appendChild(imagen);


    // Crear boton anterior

    const anterior = document.createElement("button");

    anterior.type = "button";
    anterior.className = "carrusel-btn anterior";
    anterior.textContent = "❮";

    anterior.setAttribute(
        "aria-label",
        "Imagen anterior de " + nombreProyecto
    );


    // Crear boton siguiente

    const siguiente = document.createElement("button");

    siguiente.type = "button";
    siguiente.className = "carrusel-btn siguiente";
    siguiente.textContent = "❯";

    siguiente.setAttribute(
        "aria-label",
        "Imagen siguiente de " + nombreProyecto
    );


    // Crear contador de imagenes

    const contador = document.createElement("span");

    contador.className = "carrusel-contador";
    contador.setAttribute("aria-live", "polite");


    // Agregar los controles al carrusel

    carrusel.append(anterior, siguiente, contador);


    // =========================
    // MOSTRAR IMAGEN ACTUAL
    // =========================

    function mostrarImagen() {

        imagen.src = ruta + fotos[indice];

        imagen.alt = nombreProyecto + " - " +
            fotos[indice]
                .replace(".webp", "")
                .replaceAll("-", " ");

        contador.textContent =
            (indice + 1) + " / " + fotos.length;

    }


    // =========================
    // IMAGEN ANTERIOR
    // =========================

    anterior.addEventListener("click", function () {

        indice = (indice - 1 + fotos.length) % fotos.length;

        mostrarImagen();

    });


    // =========================
    // IMAGEN SIGUIENTE
    // =========================

    siguiente.addEventListener("click", function () {

        indice = (indice + 1) % fotos.length;

        mostrarImagen();

    });


    // Mostrar la primera imagen

    mostrarImagen();

}


// =========================
// INICIALIZAR CARRUSELES
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const imagenes = document.querySelectorAll("img[data-galeria]");

    imagenes.forEach(function (imagen) {

        crearCarrusel(imagen);

    });

});

// =========================
// GALERIA AMPLIADA
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const lightbox = document.getElementById("lightbox");

    const imagenAmpliada =
        document.getElementById("lightbox-imagen");

    const titulo =
        document.getElementById("lightbox-titulo");

    const contador =
        document.getElementById("lightbox-contador");

    const cerrar =
        document.querySelector(".lightbox-cerrar");

    const anterior =
        document.querySelector(".lightbox-anterior");

    const siguiente =
        document.querySelector(".lightbox-siguiente");

    let carruselActivo = null;
    let imagenOriginal = null;


    // Actualizar contenido de la galeria

    function actualizarLightbox() {

        if (!carruselActivo) {
            return;
        }

        const imagen =
            carruselActivo.querySelector("img");

        imagenAmpliada.src = imagen.src;
        imagenAmpliada.alt = imagen.alt;

        contador.textContent =
            carruselActivo.querySelector(
                ".carrusel-contador"
            ).textContent;

    }


    // Abrir galeria

    function abrirLightbox(imagen) {

        carruselActivo =
            imagen.closest(".carrusel-proyecto");

        if (!carruselActivo) {
            return;
        }

        imagenOriginal = imagen;

        const tarjeta =
            imagen.closest(".tarjeta-proyecto");

        titulo.textContent =
            tarjeta.querySelector("h3").textContent;

        actualizarLightbox();

        lightbox.showModal();

        document.body.classList.add("galeria-abierta");

        cerrar.focus();

    }


    // Detectar clic sobre las imagenes

    document.querySelectorAll(".carrusel-proyecto img")
        .forEach(function (imagen) {

            imagen.setAttribute("tabindex", "0");
            imagen.setAttribute("role", "button");

            imagen.addEventListener("click", function () {

                abrirLightbox(imagen);

            });

            imagen.addEventListener("keydown", function (e) {

                if (e.key === "Enter" || e.key === " ") {

                    e.preventDefault();

                    abrirLightbox(imagen);

                }

            });

        });


    // Mostrar imagen anterior

    function imagenAnterior() {

        if (!carruselActivo) {
            return;
        }

        carruselActivo
            .querySelector(".carrusel-btn.anterior")
            .click();

        actualizarLightbox();

    }


    // Mostrar imagen siguiente

    function imagenSiguiente() {

        if (!carruselActivo) {
            return;
        }

        carruselActivo
            .querySelector(".carrusel-btn.siguiente")
            .click();

        actualizarLightbox();

    }


    // Eventos de los botones

    anterior.addEventListener("click", imagenAnterior);

    siguiente.addEventListener("click", imagenSiguiente);

    cerrar.addEventListener("click", function () {

        lightbox.close();

    });


    // Cerrar al hacer clic fuera

    lightbox.addEventListener("click", function (e) {

        if (e.target === lightbox) {

            lightbox.close();

        }

    });


    // Navegacion mediante teclado

    document.addEventListener("keydown", function (e) {

        if (!lightbox.open) {
            return;
        }

        if (e.key === "ArrowLeft") {

            e.preventDefault();
            imagenAnterior();

        }

        if (e.key === "ArrowRight") {

            e.preventDefault();
            imagenSiguiente();

        }

    });


    // Restaurar la pagina al cerrar

    lightbox.addEventListener("close", function () {

        document.body.classList.remove("galeria-abierta");

        if (imagenOriginal) {

            imagenOriginal.focus();

        }

        carruselActivo = null;
        imagenOriginal = null;

    });

});

// =========================
// BOTON VOLVER AL INICIO
// =========================

const botonInicio = document.getElementById("volver-inicio");

function actualizarBotonInicio() {

    if (window.scrollY > 400) {

        botonInicio.classList.add("visible");

    } else {

        botonInicio.classList.remove("visible");

    }

}

window.addEventListener("scroll", actualizarBotonInicio);

botonInicio.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

actualizarBotonInicio();


// =========================
// ICONOS DE TECNOLOGIAS
// =========================

const iconosTecnologias = {

    "C#": "csharp/csharp-original.svg",
    "C++": "cplusplus/cplusplus-original.svg",
    "Java": "java/java-original.svg",
    "JavaScript": "javascript/javascript-original.svg",

    "HTML5": "html5/html5-original.svg",
    "CSS3": "css3/css3-original.svg",
    "Bootstrap": "bootstrap/bootstrap-original.svg",
    "ASP.NET Web Forms": "dot-net/dot-net-original.svg",

    "SQL Server": "microsoftsqlserver/microsoftsqlserver-original.svg",
    "MySQL": "mysql/mysql-original.svg",
    "SQLite": "sqlite/sqlite-original.svg",
    "MongoDB": "mongodb/mongodb-original.svg",

    ".NET": "dot-net/dot-net-original.svg",
    "Windows Forms": "windows11/windows11-original.svg",
    "Android Studio": "androidstudio/androidstudio-original.svg",
    "Android": "android/android-original.svg",
    "XML": "xml/xml-original.svg",

    "Git": "git/git-original.svg",
    "GitHub": "github/github-original.svg",
    "Visual Studio": "visualstudio/visualstudio-original.svg",
    "Eclipse": "eclipse/eclipse-original.svg"

};

const rutaIconos =
    "https://cdn.jsdelivr.net/npm/devicon@2.17.0/icons/";

document.querySelectorAll(".lista-tecnologias > span")
    .forEach(function (etiqueta) {

        const tecnologia = etiqueta.textContent.trim();

        const archivo = iconosTecnologias[tecnologia];

        if (!archivo) {
            return;
        }

        const icono = document.createElement("img");

        icono.src = rutaIconos + archivo;
        icono.alt = "";
        icono.className = "icono-tecnologia";
        icono.setAttribute("aria-hidden", "true");

        if (tecnologia === "GitHub") {
            icono.classList.add("icono-blanco");
        }

        // Si el icono no carga, conservar solamente el texto

        icono.addEventListener("error", function () {
            icono.remove();
        });

        etiqueta.prepend(icono);

    });