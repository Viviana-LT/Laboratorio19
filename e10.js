const listadoDiv = document.getElementById("listadoPokemon");

async function listarPrimerosDiez() {
    let htmlContent = "";
    
    const listaPromesas = [];
    
    for (let i = 1; i <= 10; i++) {
        listaPromesas.push(obtenerDatosPokemon(i));
    }
    
    const resultados = await Promise.all(listaPromesas);
    
    for (const data of resultados) {
        if (data) {
            htmlContent += `
                <div class="pokemon-card">
                    <h4>${data.name.toUpperCase()}</h4>
                    <img src="${data.sprites.front_default}" alt="${data.name}">
                    <p>ID: <strong>${data.id}</strong></p>
                </div>
            `;
        }
    }
    
    listadoDiv.innerHTML = htmlContent || "<p style='color:red;'>No se pudo cargar el listado de Pokémon.</p>";
}

document.addEventListener("DOMContentLoaded", listarPrimerosDiez);