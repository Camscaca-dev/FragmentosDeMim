const emocoes = {

    feliz: {
        cor: "#FFE066",
        frases: [
            "Seu sorriso ilumina mais do que imagina.",
            "Aproveite este momento especial.",
            "Hoje é um ótimo dia.",
            "Você merece essa felicidade.",
            "Continue espalhando alegria."
        ]
    },

    triste: {
        cor: "#A2D2FF",
        frases: [
            "Dias difíceis também passam.",
            "Tudo bem não estar bem.",
            "Você merece carinho.",
            "Respire fundo.",
            "Cuide de si mesma."
        ]
    },

    raiva: {
        cor: "#FF8A80",
        frases: [
            "A calma também é força.",
            "Respire antes de agir.",
            "Você consegue controlar esse momento.",
            "Nem toda batalha vale a pena.",
            "Dê um tempo para si."
        ]
    },

    medo: {
        cor: "#D8C3FF",
        frases: [
            "Você é mais forte do que pensa.",
            "Um passo de cada vez.",
            "Confie em você.",
            "A coragem nasce mesmo com medo.",
            "Você consegue superar isso."
        ]
    }

};

let emocaoAtual = "";

const botoes =
    document.querySelectorAll(".botao");

const mensagem =
    document.getElementById("mensagem");

const fundo =
    document.getElementById("fundo");

const maisFrases =
    document.getElementById("maisFrases");

function mostrarFrase(emocao){

    emocaoAtual = emocao;

    fundo.style.backgroundColor =
        emocoes[emocao].cor;

    const frases =
        emocoes[emocao].frases;

    const indice =
        Math.floor(
            Math.random() * frases.length
        );

    mensagem.innerText =
        frases[indice];

    maisFrases.style.display =
        "block";
}

function novaFrase(){

    if(emocaoAtual === ""){
        return;
    }

    const frases =
        emocoes[emocaoAtual].frases;

    const indice =
        Math.floor(
            Math.random() * frases.length
        );

    mensagem.innerText =
        frases[indice];
}

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        const emocao =
            botao.getAttribute("emocao");

        mostrarFrase(emocao);

    });

});

maisFrases.addEventListener(
    "click",
    novaFrase
);