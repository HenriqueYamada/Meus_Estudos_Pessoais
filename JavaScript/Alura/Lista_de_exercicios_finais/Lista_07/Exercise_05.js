// Você vai implementar o motor de um cronômetro regressivo de 5 minutos ( 300 segundos) inspirado
// no projeto Fokus, com botão único de Iniciar/Pausar e formatação automática no padrão MM:SS .
// Desenvolva a lógica em JavaScript que: use setInterval() a cada 1000 ms para decrementar o
// tempo, formate o visor #timer com new Date(tempo * 1000).toLocaleTimeString("pt-BR", {
// minute: "2-digit", second: "2-digit" }) , permita pausar com clearInterval() e zere ao
// atingir 0 tocando um áudio de alerta.

{/* <div id="timer">05:00< div>
<button id="start-pause">Começar< button></button> */}

const visorTimer = document.querySelector("#timer");
const btnStartPause = document.querySelector("#start-pause");
const audioBeep = new Audio("./sons/beep.mp3");

let tempo = 300;
let intervaloId = null;

function mostrarTempo() {
    const data = new Date(tempo * 1000);
    const tempoFormatado = data.toLocaleTimeString("pt-BR", {
        minute: "2-digit",
        second: "2-digit"
    });
    visorTimer.textContent = tempoFormatado;
}

function zerar() {
    clearInterval(intervaloId);
    intervaloId = null;
    btnStartPause.textContent = "Começar";
}

function contagemRegressiva() {
    if (tempo <= 0) {
        audioBeep.play();
        alert("Tempo esgotado!");
        zerar();
        return;
    }

    tempo -= 1;
    mostrarTempo();
}

function iniciarOuPausar() {
    if (intervaloId) {
        // Se já está rodando, pausa
        zerar();
        return;
    }

    // Se está parado, inicia a contagem
    btnStartPause.textContent = "Pausar";
    intervaloId = setInterval(contagemRegressiva, 1000);
}

btnStartPause.addEventListener("click", iniciarOuPausar);
mostrarTempo();