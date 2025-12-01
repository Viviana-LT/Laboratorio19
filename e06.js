async function poke_img(nom) {
    const imagen = document.getElementById("pokeImg");
    try{
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nom}`);
        const data = await res.json();

        imagen.innerHTML =  ` <img src="${data.sprites.front_default}" alt="${data.name}"> `
    }catch (e){
        imagen.innerHTML =  `Error al obtener los datos `
    }
}

const nombre = "charizard";
poke_img(nombre);