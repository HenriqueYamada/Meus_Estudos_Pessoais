// A sequência de Fibonacci ( 1, 1, 2, 3, 5, 8, 13. ) é muito usada em estimativas ágeis de
// software (Planning Poker) e testes de lógica. Cada termo a partir do terceiro é a soma dos dois
// anteriores.
// Crie uma expressão de função const fibonacci = function(qtdTermos) { . } que receba
// quantos termos devem ser gerados (considere qtdTermos > 1 ) e exiba a sequência formatada no
// terminal.

const fibonacci = function (qntdTermos) {
    if (qntdTermos < 1) {
        console.log("Não é possível executar a sequência.");
        return;
    } 
    
    let num1 = 0
    let num2 = 0
    let num3 = 1

    for (let i = 1; i <= qntdTermos; i++) {
        console.log(`${num3} >> `)

        num1 = num2
        num2 = num3
        num3 = num1 + num2
    }

    console.log("FIM")
}

fibonacci(9);