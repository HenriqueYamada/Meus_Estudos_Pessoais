// A equipe de logística de um evento de tecnologia recebeu um lote de brindes e precisa embalá-los em caixas com capacidade fixa. É fundamental saber quantas caixas serão totalmente preenchidas e quantos brindes ficarão avulsos. Crie um programa que utilize o operador de resto ( % ) para calcular a quantidade de caixas completas e os brindes restantes.

const totalBrindes = 143; 
const capacidadeCaixa = 12;
const caixasCompletas = Math.trunc(totalBrindes / capacidadeCaixa)
const brindesAvulsos = totalBrindes % capacidadeCaixa

console.log(`Total de brindes: ${totalBrindes}`)
console.log(`Caixas completas: ${caixasCompletas}`)
console.log(`Brindes avulsos restantes: ${brindesAvulsos}`)