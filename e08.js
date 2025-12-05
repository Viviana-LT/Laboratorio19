let aleatorio = Math.floor(Math.random()*(898))+1;

async function buscarPokemon(id){
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();

    console.log(`Pokemon ${id}: `+data.name);
}
buscarPokemon(aleatorio);