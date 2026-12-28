// Em uma plataforma de jogos, o perfil público de um jogador exibe seu nome, pontuação e lista de
// troféus conquistados, mas dados sensíveis como o CPF devem ser removidos antes da exibição.
// Crie um programa que acesse o nome e o primeiro troféu do objeto, remova a propriedade cpf
// usando delete e percorra o array trofeus com for. of para exibir cada conquista.


const jogador = {
    nome: "Roberta R",
    cpf: "23445667889",
    pontuacao: 4576,
    trofeus: ["speedrunner", "indie"]
};

console.log(`Jogador: ${jogador.nome} | Primeiro troféu: ${jogador.trofeus[0]}`);

delete jogador.cpf;

for (const trofeu of jogador.trofeus) {
    console.log(`Tem o troféu: ${trofeu}`);
}

console.log(`CPF ainda existe no objeto? ${"cpf" in jogador}`);