const inputNome = document.getElementById("nome")


async function buscar() {
 const response = await fetch(`https://viacep.com.br/ws/${55014460}/json/`)
 
 let endereco = await response.json()

 console.log(inputNome.value)
}


