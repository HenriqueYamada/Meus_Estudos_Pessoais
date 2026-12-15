// A secretaria de uma universidade precisa validar dois critérios em seu sistema acadêmico: verificar se o
// ano letivo informado é bissexto (divisível por 4 e não divisível por 100, ou divisível por 400) e definir
// se o aluno tem direito a um bônus de nota (média maior ou igual a 8 e no máximo 2 faltas).
// Crie um programa que avalie e exiba os dois resultados de forma independente usando condições
// compostas

const ano = 2024;
const estudante = "Roberta";
const nota = 8.5;
const faltas = 3;

// Ano bissexto
if ((ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0) {
    console.log(`${ano} é um ano bissexto`)
} else {
    console.log(`${ano} não é um ano bissexto`)
}

// Notas
if ((nota < 8) && (faltas < 3)) {
    console.log(`${estudante} Recebe não recebe bônus (Nota insuficiente)`)
} else if ((nota >= 8) && (faltas > 2)) {
    console.log(`${estudante} Recebe não recebe bônus (Excedeu limite de faltas)`)
} else if ((nota < 8) && (faltas > 2)) {
    console.log(`${estudante} Recebe não recebe bônus (Excedeu limite de faltas e teve nota insuficiente)`)
} else {
    console.log(`${estudante} Recebe receb bônus!`)
}