const tiposDiv = document.getElementById("tiposResultado");

async function buscarPokemonPorNombre() {
    const identificador = document.getElementById("inputNombre").value.toLowerCase().trim();

    if (!identificador) {
        tiposDiv.innerHTML = "<p style='color:red;'>Por favor, ingresa un nombre o ID.</p>";
        return;
    }
    
    tiposDiv.innerHTML = "<p>Buscando tipos...</p>";

    const data = await obtenerDatosPokemon(identificador);

    if (data) {
        const tipos = data.types.map(t => t.type.name); 
        const tiposTexto = tipos.join(", ");
        
        tiposDiv.innerHTML = `
            <h3>${data.name.toUpperCase()}</h3>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Tipos:</strong> ${tiposTexto}</p>
        `;
    } else {
        tiposDiv.innerHTML = "<p style='color:red;'>Pokémon no encontrado. Intenta con otra ID o nombre.</p>";
    }
}