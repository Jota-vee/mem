function dados_iniciais() {
    let dificuldade = document.querySelector("#dificuldade").value;
    let tempo = document.querySelector("#tempo");
    localStorage.setItem("dificuldade", dificuldade);
    localStorage.setItem("tempo", tempo.value);
}

let dificuldade = document.querySelector("#dificuldade");
let descricao = document.querySelector("#descricao");

dificuldade.addEventListener("change", function() {
    if(dificuldade.value == "impossivel"){
        descricao.textContent="toda vez que o jogador tentar um par de imagens, elas serão embaralhadas após a tentativa";
    }
    else if(dificuldade.value == "dificil"){
        descricao.textContent="toda vez que o jogador tentar um par de imagens, elas rotacionarão em sentido horário";
    }
    else if(dificuldade.value == "normal"){
        descricao.textContent="jogo da memória normal sem nada novo, você clica em uma e depois em outra e tenta acertar";
    }
    else{
        descricao.textContent="toda vez que o jogador clicar em uma imagem, irá ser revelado a posição de seu par";
    }
  });