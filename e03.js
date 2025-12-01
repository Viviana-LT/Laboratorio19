try{
    let id = parseInt(prompt("Ingrese una ID"))
    if(isNaN(id))
        throw new Error("ID ingresado no es un numero")

    if(id < 0)
        throw new Error("ID ingresado no es valido")

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(res => res.json())
        .then(data => console.log(`Nombre: ${data.name}`))
        .catch(err => console.log(`Error de busqueda: ${err.message}`))
}catch(e){
    console.log(`Error: ${e.message}`);
}

