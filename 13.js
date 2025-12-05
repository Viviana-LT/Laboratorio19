const resultadoStats13 = document.getElementById("resultadoStats13");

async function buscarStats13() {
    const identificador = document.getElementById("inputStats13").value.toLowerCase().trim();

    if (!identificador) {
        resultadoStats13.innerHTML = "<p style='color:red;'>Por favor, ingresa un nombre o ID.</p>";
        return;
    }

    resultadoStats13.innerHTML = "<p>Buscando estadísticas...</p>";

    const data = await obtenerDatosPokemon(identificador);

    if (data) {
        const statsRequeridas = ["hp", "attack", "defense"];

        const statsFiltradas = data.stats.filter(s => 
            statsRequeridas.includes(s.stat.name)
        );

        let tablaHtml = `
            <h3>${data.name.toUpperCase()} (ID: ${data.id})</h3>
            <table id="statsTable">
                <thead>
                    <tr><th>Estadística</th><th>Valor Base</th></tr>
                </thead>
                <tbody>
        `;

        statsFiltradas.forEach(stat => {
            tablaHtml += `
                <tr>
                    <td><strong>${stat.stat.name.toUpperCase()}</strong></td>
                    <td>${stat.base_stat}</td>
                </tr>
            `;
        });

        tablaHtml += `
                </tbody>
            </table>
        `;
        
        resultadoStats13.innerHTML = tablaHtml;
    } else {
        resultadoStats13.innerHTML = "<p style='color:red;'>Pokémon no encontrado para mostrar estadísticas.</p>";
    }
}