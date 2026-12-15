// Você está criando uma ferramenta para um arquiteto calcular rapidamente o orçamento de pintura de
// uma parede retangular. Cada litro de tinta rende exatamente 2 metros quadrados, uma lata fechada
// contém 3.6 litros (considere o cálculo exato de litros e o custo proporcional por litro) e o cliente
// estrangeiro deseja ver o valor final também em dólares.
// Crie um programa que calcule a área da parede, a quantidade de tinta necessária em litros, o custo
// total em reais e o valor convertido em dólares.

const largura = 4.5;
const altura = 2.8;
const precoPorLitro = 38.50;
const cotacaoDolar = 5.20;
const lata = 3.6

const area = largura * altura
const tintaNecessaria = area / 2
const custoReal = tintaNecessaria * precoPorLitro
const custoDolar = custoReal / cotacaoDolar

console.log(`Área da parede: ${area} m²`)
console.log(`Tinta necessária: ${tintaNecessaria} litros`)
console.log(`Custo total (BRL): R$ ${custoReal.toFixed(2)}`)
console.log(`Custo total (USD): US$${custoDolar.toFixed(2)}`)