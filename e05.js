async function altura_peso(nom) {
    
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nom}`)

    const data = await res.json();
    console.log(`Altura: ${data.height * 10} cen`);
    console.log(`Peso: ${data.weight / 10} Kg`);
}

const nombre = "pikachu";
altura_peso(nombre);