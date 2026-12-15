// Você está ajudando a equipe financeira de uma loja virtual a automatizar o cálculo de lucro unitário dos produtos cadastrados. Para cada item, o sistema recebe o preço de custo e o preço de venda. Crie um programa que calcule o lucro em reais e o percentual de lucro sobre o custo, exibindo o resultado formatado com duas casas decimais.

const produto = "Teclado Mecânico"; 
const precoCusto = 180; 
const precoVenda = 250;

const lucro = precoVenda - precoCusto
const margem = lucro / precoCusto * 100

console.log(`Produto: ${produto}`);
console.log(`Lucro: R$ ${lucro}`);
console.log(`Margem sobre o custo: ${margem.toFixed(2)}%`);