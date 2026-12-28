// Você está criando um gerenciador simples de tarefas diárias no terminal. Durante o dia, o usuário
// adiciona uma nova pendência ao final da lista e, logo depois, decide cancelar a última tarefa
// adicionada.
// Crie um programa que utilize .push() para adicionar uma tarefa, exiba a lista atualizada, use
// .pop() para remover a última tarefa e exiba o item removido e a lista final.

const tarefas = ["Estudar JS", "Revisar HTML", "Fazer exercícios"];
const novaTarefa = "Pagar boletos";

function adicionarTarefa(tarefa) {
    tarefas.push(tarefa);
    console.log("Lista atualizada:", tarefas);
}

function removerTarefa() {
    const tarefaRemovida = tarefas.pop();
    console.log("Item removido:", tarefaRemovida);
    console.log("Lista final:", tarefas);
}

console.log("Escolha uma operação para ser executada:");
console.log("1 - Adicionar nova tarefa");
console.log("2 - Remover última tarefa");

const executar = 2;

switch (executar) {
    case 1:
        adicionarTarefa(novaTarefa);
        break;

    case 2:
        removerTarefa();
        break;

    default:
        console.log("Operação inválida.");
}
