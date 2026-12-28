// Cada máquina inspecionada em uma fábrica gera um objeto com medições técnicas (temperatura,
// vibração, pressão e ruído). A equipe de engenharia precisa listar todas as categorias avaliadas, seus
// valores e emitir um status de "alerta" caso qualquer medição passe de 50.
// Crie um programa que utilize Object.keys() , Object.values() e Object.entries() (com
// desestruturação for (let [chave, valor] of entradas) ) para gerar o detalhamento.

const relatorio = {
    temperatura: 75,
    vibracao: 40,
    pressao: 55,
    nivelRuido: 30
};

const categorias = Object.keys(relatorio)
const valores = Object.values(relatorio)
const entradas = Object.entries(relatorio);

console.log("Categorias:", categorias);
console.log("Valores:", valores);
console.log("Detalhamento:");

for (let [chave, valor] of entradas) {
    const status = valor > 50 ? "Alerta" : "Ok"
    console.log(`${chave}: ${valor} (${status})`)
}