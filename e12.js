const statsDiv = document.getElementById("statsResultado");

async function mostrarEstadisticas() {
    const identificador = document.getElementById("inputStats").value.toLowerCase().trim();

    if (!identificador) {
        statsDiv.innerHTML = "<p style='color:red;'>Por favor, ingresa un nombre o ID.</p>";
        return;
    }
    
    statsDiv.innerHTML = "<p>Buscando estadísticas...</p>";

    const data = await obtenerDatosPokemon(identificador);

    if (data) {
        const statsHtml = data.stats.map(s => `
            <li><strong>${s.stat.name.toUpperCase()}:</strong> ${s.base_stat}</li>
        `).join('');

        statsDiv.innerHTML = `
            <h3>Estadísticas de ${data.name.toUpperCase()}</h3>
            <ul>
                ${statsHtml}
            </ul>
        `;
    } else {
        statsDiv.innerHTML = "<p style='color:red;'>Pokémon no encontrado para mostrar estadísticas.</p>";
    }
}