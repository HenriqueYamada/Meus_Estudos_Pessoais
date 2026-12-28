// O painel administrativo de uma academia exibe rapidamente quais alunos estão com a matrícula ativa
// e quais estão com o plano inativo.
// Crie um programa que percorra o array de objetos clientes usando for. of e exiba o nome de
// cada pessoa seguido de "Ativo" ou "Inativo" .

const clientes = [
    { nome: "Marina M", ativo: true },
    { nome: "Rafael R", ativo: false },
    { nome: "Fabio F", ativo: false }
];

for (const cliente of clientes) {
    const status = cliente.ativo ? "Ativo" : "Inativo";
    console.log(`Status cliente ${cliente.nome}: ${status}`)
}