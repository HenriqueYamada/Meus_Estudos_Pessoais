// Em uma lista de tarefas já persistida no localStorage , o usuário precisa de dois botões de limpeza:
// um para remover apenas os itens marcados como concluídos e outro para apagar todos os itens de
// uma vez.
// Crie uma função removerTarefas(somenteCompletas) que remova os elementos correspondentes do
// DOM com .remove() , atualize o array usando .filter() (ou esvazie com [] ) e sincronize com o
// localStorage .

const btnRemoverConcluidas = document.querySelector("#btn-remover-concluidas");
const btnRemoverTodas = document.querySelector("#btn-remover-todas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [
    { descricao: "Ler apostila", completa: true },
    { descricao: "Resolver exercício 69", completa: false }
];

function atualizarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function removerTarefas(somenteCompletas) {
    const seletor = somenteCompletas
        ? ".tarefa-item-completa"
        : ".tarefa-item";

    document.querySelectorAll(seletor).forEach((elemento) => {
        elemento.remove();
    });

    tarefas = somenteCompletas
        ? tarefas.filter((tarefa) => !tarefa.completa)
        : [];

    atualizarTarefas();
}

btnRemoverConcluidas.addEventListener("click", () => removerTarefas(true));
btnRemoverTodas.addEventListener("click", () => removerTarefas(false));