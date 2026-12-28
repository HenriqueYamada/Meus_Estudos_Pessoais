// No sistema acadêmico de uma faculdade, a lógica de notas foi dividida em duas responsabilidades:
// calcular a média do aluno e determinar sua situação final com base nessa média.
// Crie uma função calcularMedia(n1, n2) que retorne a média aritmética, e uma segunda função
// verificarSituacao(media) que retorne "APROVADO" (≥ 7), "RECUPERAÇÃO" (≥ 5 e < 7) ou
// "REPROVADO" (< 5).

function verificarSituacao (media) {
    if (media >= 7) {
        return "Aprovado"
    } else if (media >= 5) {
        return "Recuperação"
    } else {
        return "Reprovado"
    }
}

const calcularMedia = (n1, n2) => (n1 + n2) / 2;

const mediaAluno = calcularMedia(5.5, 6.5);
console.log(`Média: ${mediaAluno.toFixed(1)} | Situação: ${verificarSituacao(mediaAluno)}`);