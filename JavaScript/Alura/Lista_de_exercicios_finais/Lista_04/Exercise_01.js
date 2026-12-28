// Para padronizar os cabeçalhos dos relatórios de terminal de uma empresa, você precisa de uma função
// reutilizável que exiba uma mensagem envolvida por bordas decorativas e repetida quantas vezes o
// operador solicitar.
// Crie uma função gerador(mensagem, repeticoes) que imprima uma linha superior de traços, repita
// a mensagem conforme o parâmetro informado e finalize com outra linha de traços.

function gerador(mensagem, repeticoes = 1) {
    if (repeticoes <= 0) return;

    const borda = "+-------=======-------+";

    console.log(borda);

    for (let i = 0; i < repeticoes; i++) {
        console.log(mensagem);
    }

    console.log(borda);
}

gerador("Aprendendo Funções!", 3);
gerador("Relatório de Vendas", 2);