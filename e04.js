let nombre = "vivillon";

fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
    .then(res => res.json())
    .then(data => console.log(`Altura: ${data.height * 10} cen \nPeso: ${data.weight / 10} Kg`))
    .catch(err => console.log(`Error de busqueda: ${err.message}`))