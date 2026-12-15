// Você foi contratado para criar a lógica inicial do PDV (Ponto de Venda) de uma loja de eletrônicos. Ao fechar uma compra, o cliente pode pagar em dinheiro no caixa ou simular o parcelamento com acréscimo simples. Crie um programa que calcule o troco para pagamento em dinheiro, o valor com 10% de desconto à vista e o valor de cada parcela aplicando uma taxa simples de acréscimo de 5% sobre o valor original.

const valorCompra = 450; 
const valorPagoDinheiro = 500; 
const quantidadeParcelas = 3;
const desconto = 10
const acrescimo = 5

const troco = valorPagoDinheiro - valorCompra
const aVista = valorCompra - valorCompra / desconto
const parcela = (valorCompra / quantidadeParcelas)
const parcelaComAcrescimo = parcela + (parcela * 5 / 100)
const totalComAcrescimo = parcelaComAcrescimo * quantidadeParcelas

console.log(`Valor da compra: R$ ${valorCompra}`)
console.log(`Troco (dinheiro): R$ ${troco}`)
console.log(`À vista (${desconto} % de desconto): R$ ${aVista}`)
console.log(`Parcelado em ${quantidadeParcelas}x (acréscimo de ${acrescimo}%): ${quantidadeParcelas}x de R$ ${parcelaComAcrescimo.toFixed(2)} (Total: R$ ${totalComAcrescimo})`)