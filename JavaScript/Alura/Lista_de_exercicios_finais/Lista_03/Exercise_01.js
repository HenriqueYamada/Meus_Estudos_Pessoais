// Você está programando o painel de um forno industrial que precisa exibir uma contagem regressiva
// segundo a segundo antes de iniciar a operação. Ao chegar em zero, o painel deve avisar que o
// equipamento está pronto.
// Crie um programa usando um laço for que faça a contagem regressiva a partir do tempo inicial até
// 1 e, ao final, exiba a mensagem de liberação.

const segundosIniciais = 5;

function iniciarContagem(segundos) {
    if (segundos <= 0) {
        console.log("Forno pronto para uso!");
        return; // Caso base: interrompe a recursão
    }

    console.log(`Aquecendo... ${segundos}s`);

    setTimeout(() => {
        iniciarContagem(segundos - 1);
    }, 1000);
}

if (segundosIniciais <= 0) {
    console.log("Tempo inválido: defina um valor maior que zero.");
} else {
    iniciarContagem(segundosIniciais);
}