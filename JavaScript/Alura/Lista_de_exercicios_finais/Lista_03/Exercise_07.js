// Um aplicativo financeiro ajuda usuários a planejarem suas reservas. Todo mês, o usuário deposita um
// valor fixo e o saldo existente rende 1% antes do novo depósito.
// Crie um programa usando while que simule mês a mês até o saldo atingir ou ultrapassar a meta
// desejada, exibindo quantos meses foram necessários e o saldo final.

let saldo = 100;
const depositoMensal = 150;
const meta = 600;
const meses = []

while (saldo < meta) {
    saldo = saldo * 1.01 + depositoMensal
    meses.push(saldo)
    console.log(`Mês ${meses.length}: R$ ${saldo.toFixed(2)}`)
}

console.log(`Meta atingida em ${meses.length} meses! Saldo final: R$ ${saldo.toFixed(2)}`)