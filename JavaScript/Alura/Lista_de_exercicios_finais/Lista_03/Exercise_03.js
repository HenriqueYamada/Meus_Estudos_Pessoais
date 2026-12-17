// Uma cafeteria registra o faturamento diário de segunda a sexta-feira em uma lista de valores. No fim
// da semana, o gerente precisa saber o faturamento total acumulado e a média diária.
// Crie um programa que percorra a lista com um laço for por índice, some todos os valores e exiba o
// total e a média diária com duas casas decimais.

const vendas = [420.50, 380.00, 510.25, 490.00, 615.75];
let somaVendas = 0

vendas.forEach(venda => {
    somaVendas += venda;
})

if (vendas.length > 0) {
    const media = somaVendas / vendas.length

    console.log(`Total faturado na semana: R$ ${somaVendas.toFixed(2)}`)
    console.log(`Média diária: R$ ${media.toFixed(2)}`)
} else {
    console.log(`Não houve diária`)
}