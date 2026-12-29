// Para manter o código organizado, o botão de finalizar uma etapa dispara um evento customizado no
// documento, e o painel de conquistas escuta esse evento para incrementar o placar de etapas
// concluídas.
// Ao clicar em #btn-concluir , crie e dispare new CustomEvent("EtapaFinalizada") via
// document.dispatchEvent() . Em outro listener document.addEventListener("EtapaFinalizada",
// . ) , atualize o contador na tela.

{/* <button id="btn-concluir">Finalizar Etapa< button>
<p>Etapas concluídas: <span id="contador">0< span>< p> */}

const btnConcluir = document.querySelector("#btn-concluir");
const contadorElemento = document.querySelector("#contador");

let totalEtapas = 0;

// Parte 1: O botão apenas dispara o aviso customizado
btnConcluir.addEventListener("click", () => {
    const evento = new CustomEvent("EtapaFinalizada");
    document.dispatchEvent(evento);
});

// Parte 2: O listener do painel escuta o aviso e atualiza o placar
document.addEventListener("EtapaFinalizada", () => {
    totalEtapas += 1;
    contadorElemento.textContent = totalEtapas;
});