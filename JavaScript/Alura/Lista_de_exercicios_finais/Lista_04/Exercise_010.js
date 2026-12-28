// Você está desenvolvendo a simulação de uma loteria interativa. Quando o participante envia seu
// número da sorte (de 1 a 10), o sistema exibe uma mensagem de processamento e aguarda 2
// segundos antes de revelar o número sorteado e avisar se o usuário ganhou ou não.
// Crie uma função realizarSorteio(palpite, callbackResultado) que exiba "Sorteando. " , use
// setTimeout com 2000 ms para sortear um número aleatório de 1 a 10 e invoque o callback
// passando o palpite e o número sorteado para exibir o resultado final.

function realizarSorteio(palpite, callbackResultado) {
    console.log("Sorteando ...");

    setTimeout(() => {
        const sorteado = Math.floor(Math.random() * 10) + 1;
        callbackResultado(palpite, sorteado);
    }, 2000);
}

const palpite = 7;

realizarSorteio(palpite, (palpite, sorteado) => {
    const resultado = palpite === sorteado ? "Parabéns, você ganhou!" : "Não foi dessa vez!";
    console.log(`Seu palpite: ${palpite} | Sorteado: ${sorteado}`);
    console.log(resultado);
});