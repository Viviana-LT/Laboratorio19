const contenedorBusqueda = document.getElementById("resultadoBusqueda");

async function buscarPokemonPorId() {
    const id = document.getElementById("inputId").value;
   
    if (!id || id <= 0) {
        contenedorBusqueda.innerHTML = "<p style='color:red;'>Por favor, ingrese una ID válida (mayor a 0).</p>";
        return;
    }
    
    contenedorBusqueda.innerHTML = "<p>Cargando...</p>";
    
    const data = await obtenerDatosPokemon(id);
    
    if (data) {
        const habilidades = data.abilities.map(a => a.ability.name).join(", ");
        
        contenedorBusqueda.innerHTML = `
            <h3><strong>${data.name.toUpperCase()}</strong> (ID: ${data.id})</h3>
            <img src="${data.sprites.front_default}" alt="Imagen de ${data.name}">
            <p><strong>Peso: </strong>${data.weight / 10} kg</p>
            <p><strong>Altura: </strong>${data.height / 10} m</p>
            <p><strong>Habilidades: </strong>${habilidades}</p>    
        `;
    } else {
        contenedorBusqueda.innerHTML = "<p style='color:red;'>No se pudo cargar el Pokémon. Verifica la ID.</p>";
    }
}