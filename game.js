const jogadas = ["pedra", "papel", "tesoura"];
const palavrasDoBot = ["Pedra", "Papel", "Corte"];
const chavesVigenere = ["SOL", "MAR", "LUA", "REI", "CEU"];
const totalRounds = 3;

const seletorNivel = document.getElementById("nivel");
const botaoNovaPartida = document.getElementById("novaPartida");
const botaoProximo = document.getElementById("proximo");
const campoChave = document.getElementById("chave");
const textoPlacar = document.getElementById("placar");
const textoCifrado = document.getElementById("cifrado");
const textoDica = document.getElementById("dica");
const textoDecifrado = document.getElementById("decifrado");
const textoResultado = document.getElementById("resultado");
const botoesJogador = document.querySelectorAll("button.mao");
const maosDoBot = document.querySelectorAll("[data-bot]");

let nivel = 1;
let round = 0;
let pontosJogador = 0;
let pontosBot = 0;
let jogadaBot = "";
let mensagem = "";
let podeJogar = false;

function novaPartida() {
    nivel = Number(seletorNivel.value);
    round = 0;
    pontosJogador = 0;
    pontosBot = 0;
    proximoRound();
}

function proximoRound() {
    round = round + 1;

    const numeroSorteado = Math.floor(Math.random() * 3);
    jogadaBot = jogadas[numeroSorteado];

    mensagem = "Vou jogar: " + palavrasDoBot[numeroSorteado];

    let dica = "";

    if (nivel === 1) {
        const chave = Math.floor(Math.random() * 25) + 1;
        textoCifrado.textContent = cifrarCesar(mensagem, chave);
        dica = "César: cada letra andou " + chave + " casas no alfabeto. Chave: " + chave;
        campoChave.placeholder = "1 a 25";
    } else if (nivel === 2) {
        const chave = Math.floor(Math.random() * 25) + 1;
        textoCifrado.textContent = cifrarCesar(mensagem, chave);
        dica = 'César com a chave escondida (1 a 25). Dica: toda mensagem começa com "VOU JOGAR:".';
        campoChave.placeholder = "1 a 25";
    } else {
        const posicao = Math.floor(Math.random() * chavesVigenere.length);
        const chave = chavesVigenere[posicao];
        textoCifrado.textContent = cifrarVigenere(mensagem, chave);
        dica = "Vigenère: cada letra anda um tanto diferente, de acordo com a chave. Chave: " + chave;
        campoChave.placeholder = "ex: ABC";
    }

    textoDica.textContent = dica;
    campoChave.value = "";
    textoDecifrado.textContent = "—";
    textoResultado.textContent = "Round " + round + " de " + totalRounds + ": escolha sua jogada.";
    botaoProximo.hidden = true;

    for (let i = 0; i < maosDoBot.length; i++) {
        maosDoBot[i].classList.remove("escolhida");
    }
    for (let i = 0; i < botoesJogador.length; i++) {
        botoesJogador[i].disabled = false;
    }

    podeJogar = true;
    atualizarPlacar();
}

function decifrar() {
    const chave = campoChave.value.trim();

    if (chave === "") {
        textoDecifrado.textContent = "—";
    } else if (nivel === 3) {
        textoDecifrado.textContent = decifrarVigenere(textoCifrado.textContent, chave);
    } else if (isNaN(chave)) {
        textoDecifrado.textContent = "Digite um número";
    } else {
        textoDecifrado.textContent = decifrarCesar(textoCifrado.textContent, Number(chave));
    }
}

function quemGanhou(jogadaJogador, jogadaBot) {
    if (jogadaJogador === jogadaBot) {
        return "empate";
    }

    if (
        (jogadaJogador === "pedra" && jogadaBot === "tesoura") ||
        (jogadaJogador === "papel" && jogadaBot === "pedra") ||
        (jogadaJogador === "tesoura" && jogadaBot === "papel")
    ) {
        return "jogador";
    }

    return "bot";
}

function jogar(jogadaJogador) {
    if (podeJogar === false) {
        return;
    }
    podeJogar = false;

    for (let i = 0; i < botoesJogador.length; i++) {
        botoesJogador[i].disabled = true;
    }
    document.querySelector('[data-bot="' + jogadaBot + '"]').classList.add("escolhida");

    const vencedor = quemGanhou(jogadaJogador, jogadaBot);
    let texto = "";

    if (vencedor === "empate") {
        texto = "Empate!";
    } else if (vencedor === "jogador") {
        pontosJogador = pontosJogador + 1;
        texto = "Você ganhou o round!";
    } else {
        pontosBot = pontosBot + 1;
        texto = "O bot ganhou o round.";
    }

    textoResultado.textContent = texto + ' Mensagem original: "' + mensagem + '"';
    atualizarPlacar();

    if (round < totalRounds) {
        botaoProximo.hidden = false;
    } else {
        let fim = "";

        if (pontosJogador > pontosBot) {
            fim = "Você venceu a partida!";
        } else if (pontosJogador < pontosBot) {
            fim = "O bot venceu a partida.";
        } else {
            fim = "A partida empatou.";
        }

        textoResultado.textContent = textoResultado.textContent + " " + fim + ' Clique em "Nova partida" para jogar de novo.';
    }
}

function atualizarPlacar() {
    textoPlacar.textContent = "Round " + round + "/" + totalRounds + " · Você " + pontosJogador + " x " + pontosBot + " Bot";
}

for (let i = 0; i < botoesJogador.length; i++) {
    const botao = botoesJogador[i];

    botao.addEventListener("click", function () {
        jogar(botao.dataset.jogada);
    });
}

campoChave.addEventListener("input", decifrar);
botaoProximo.addEventListener("click", proximoRound);
botaoNovaPartida.addEventListener("click", novaPartida);
seletorNivel.addEventListener("change", novaPartida);

novaPartida();
