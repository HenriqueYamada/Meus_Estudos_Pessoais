// Um banco digital aprova empréstimos somente quando três regras são atendidas simultaneamente: o
// cliente deve ter score igual ou superior a 600, não estar com nome negativado e o valor da parcela
// não pode ultrapassar 30% da renda mensal.
// Crie um programa que calcule o valor máximo permitido da parcela e informe se o crédito foi
// aprovado ou reprovado (indicando o motivo quando reprovado).

const rendaMensal = 4000;
const valorParcela = 1350;
const score = 720;
const nomeNegativado = false;

const limiteParcela = rendaMensal * 0.30;
const motivosReprovacao = [];

if (score < 600) {
    motivosReprovacao.push("Score abaixo de 600");
}

if (nomeNegativado) {
    motivosReprovacao.push("Nome negativado");
}

if (valorParcela > limiteParcela) {
    motivosReprovacao.push("A parcela excede 30% da renda mensal");
}

console.log(`Parcela solicitada: R$ ${valorParcela.toFixed(2)} | Limite (30%): R$ ${limiteParcela.toFixed(2)}`);

if (motivosReprovacao.length > 0) {
    console.log(`Crédito reprovado: ${motivosReprovacao.join("; ")}.`);
} else {
    console.log("Crédito aprovado!");
}