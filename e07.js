async function listar(cantidad){
    const results = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data =  await results.json();
    
    let contador = 0;
    for(let poke of data.results){
        console.log("- "+poke.name);
        if(contador==cantidad)
            break;
    }  
}

listar(20);