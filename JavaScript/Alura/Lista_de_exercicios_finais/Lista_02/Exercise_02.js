// Em um sistema de ranking de jogos, você precisa comparar a pontuação de dois jogadores para
// definir quem venceu a rodada (ou se houve empate) e informar se a maior pontuação é um número
// par ou ímpar.
// Crie um programa usando if / else if / else que identifique o vencedor da partida e informe a
// paridade da pontuação vencedora.

const pontosJogadorA = 48;
const pontosJogadorB = 35;
let vencedor = null

if (pontosJogadorA > pontosJogadorB) {
    console.log(`Jogador A venceu com ${pontosJogadorA} pontos!`)
    vencedor = pontosJogadorA
} else if (pontosJogadorB > pontosJogadorA) {
    console.log(`Jogador B venceu com ${pontosJogadorB} pontos!`)
    vencedor = pontosJogadorB
} else {
    console.log("Empate!")
}

if (vencedor !== null) {
    const paridade = vencedor % 2 === 0 ? "PAR" : "ÍMPAR"
    console.log(`A pontuação vencedora é ${paridade}!`)
}