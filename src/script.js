const emocoes = {

    happy: {
        cor: "#FFE066",
        frases: [
            "Your smile shines brighter than you imagine.",
            "Enjoy this special moment.",
            "Today is a great day.",
            "You deserve this happiness.",
            "Keep spreading joy."
        ]
    },

    sad: {
        cor: "#A2D2FF",
        frases: [
            "Hard days pass too.",
            "It's okay not to be okay.",
            "You deserve care.",
            "Take a deep breath.",
            "Take care of yourself."
        ]
    },

    angry: {
        cor: "#FF8A80",
        frases: [
            "Calmness is strength too.",
            "Breathe before acting.",
            "You can handle this moment.",
            "Not every battle is worth it.",
            "Give yourself some time."
        ]
    },

    afraid: {
        cor: "#D8C3FF",
        frases: [
            "You are stronger than you think.",
            "One step at a time.",
            "Trust yourself.",
            "Courage grows even with fear.",
            "You can get through this."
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
