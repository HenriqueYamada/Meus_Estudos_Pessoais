// Ao importar cadastros de uma planilha antiga, você percebeu que alguns CPFs vieram como números
// e outros como strings. Além disso, a loja aplicará 10% de desconto em toda a tabela de preços.
// Crie um programa que use .map() para converter todos os CPFs para String() e gerar um novo
// array com os preços reduzidos em 10% (formatados com .toFixed(2) ).

const cpfs = ["12323434545", 43254365434, "76547865345", 56768767564];
const precos = [100, 250, 80];

const cpfsNormalizados = cpfs.map(String)
const precosAjustados = precos.map((preco) => (preco * 0.9).toFixed(2));

console.log("CPFs normalizados:", cpfsNormalizados);
console.log("Preços com 10% OFF:", precosAjustados);