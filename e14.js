const contenedor = document.getElementById("pokemonCardsContainer");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");

const POKEMONES_TOTALES = 12;
const POKEMONES_POR_PAGINA = 3;
let paginaActual = 0;
let datosCompletos = [];

async function cargarDatosIniciales() {
    contenedor.innerHTML = "<p>Cargando datos iniciales...</p>";
    
    const promesas = [];
    for (let i = 1; i <= POKEMONES_TOTALES; i++) {
        promesas.push(obtenerDatosPokemon(i));
    }
    
    datosCompletos = await Promise.all(promesas);
    datosCompletos = datosCompletos.filter(p => p !== null);

    if (datosCompletos.length > 0) {
        mostrarPagina(0);
        contenedor.innerHTML = "<p style='color:red;'>Error al cargar los Pokémon iniciales.</p>";
    }
}


function mostrarPagina(nuevaPagina) {
    paginaActual = nuevaPagina;
    const inicio = paginaActual * POKEMONES_POR_PAGINA;
    const fin = inicio + POKEMONES_POR_PAGINA;
    
    const pokemonesAMostrar = datosCompletos.slice(inicio, fin);

    let htmlContent = "";
    
    pokemonesAMostrar.forEach(data => {
        htmlContent += `
            <div class="pokemon-card">
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <h4>${data.name.toUpperCase()}</h4>
                <p>ID: <strong>${data.id}</strong></p>
            </div>
        `;
    });

    contenedor.innerHTML = htmlContent;

    actualizarNavegacion();
}

function actualizarNavegacion() {
    const totalPaginas = Math.ceil(datosCompletos.length / POKEMONES_POR_PAGINA) - 1; // Máximo índice de página

    btnAnterior.disabled = paginaActual === 0;
    btnSiguiente.disabled = paginaActual >= totalPaginas;
}


function navegar(direccion) {
    const nuevaPagina = paginaActual + direccion;
    const totalPaginas = Math.ceil(datosCompletos.length / POKEMONES_POR_PAGINA);

    if (nuevaPagina >= 0 && nuevaPagina < totalPaginas) {
        mostrarPagina(nuevaPagina);
    }
}
document.addEventListener("DOMContentLoaded", cargarDatosIniciales);