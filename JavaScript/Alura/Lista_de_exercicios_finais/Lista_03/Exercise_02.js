// Um aplicativo infantil de matemática precisa gerar automaticamente a tabuada de qualquer número
// escolhido pelo estudante, indo do multiplicador 1 até o 10.
// Crie um programa com o laço for que exiba a tabuada completa de 1 a 10 do número informado.

const numeroBase = 7;

function tabuada(num, cont = 1) {
    if (cont <= 10) {
        setTimeout(() => {
            const resultMultiplcacao = num * cont
                console.log(`${num} x ${cont} = ${resultMultiplcacao}`)
                tabuada(num, cont + 1)
        }, 1000)
    }
}

tabuada(numeroBase)