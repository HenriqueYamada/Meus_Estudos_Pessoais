// No back-end de uma plataforma de cursos, cada curso possui um título, uma lista de estudantes com
// seu progresso (0 a 100) e um método interno para gerar o resumo da turma.
// Crie o objeto (ou classe) curso com o método gerarRelatorio() que percorra this.estudantes ,
// exiba "Aprovado" para progresso ≥ 70 (ou "Em andamento" caso contrário), além do total de
// estudantes e da média geral.

const curso = {
    titulo: "JavaScript Intermediário",
    estudantes: [
        { nome: "Ana", progresso: 85 },
        { nome: "Carlos", progresso: 40 },
        { nome: "Juliana", progresso: 72 },
        { nome: "Pedro", progresso: 60 }
    ],

    gerarRelatorio() {
        let somaProgresso = 0;

        for (const estudante of this.estudantes) {
            const situacao = estudante.progresso >= 70 ? "Aprovado" : "Em andamento";
            somaProgresso += estudante.progresso;

            console.log(
                `Estudante: ${estudante.nome} | Progresso: ${estudante.progresso}% | Situação: ${situacao}`
            );
        }

        const totalEstudantes = this.estudantes.length;
        const mediaGeral = somaProgresso / totalEstudantes;

        console.log(
            `Total de estudantes: ${totalEstudantes} | Média geral: ${mediaGeral.toFixed(2)}%`
        );
    }
};

curso.gerarRelatorio();