
var amigos = []


function adicionarAmigo() {
    var nome = document.getElementById('amigo').value;
    var listaAmigos = document.getElementById('listaAmigos');

    if (nome == ""){
        alert("Por favor, insira um nome.");
    } else {
        amigos.push(nome);
        document.getElementById('amigo').value = "";
        listaAmigos.innerHTML = "";
       for (let i = 0; i < amigos.length; i++) {
        listaAmigos.innerHTML += "<li>" + amigos[i] + "</li>";
       }
    } 
    
}


function sortearAmigo() {
  var random = Math.floor(Math.random() * amigos.length);
  var sortear = document.getElementById('resultado');

    if (amigos.length === 0){
        alert("Não há nomes a serem sorteados!")
    }else{
        sortear.innerHTML = amigos[random]

    }

}