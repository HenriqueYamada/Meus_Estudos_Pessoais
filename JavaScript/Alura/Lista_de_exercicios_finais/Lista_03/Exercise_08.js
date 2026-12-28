// Você está desenvolvendo uma ferramenta de análise textual para um editor de redações. O sistema
// precisa contar quantas vogais (sem acento: a, e, i, o, u ) e quantas letras/caracteres sem espaço
// existem em uma frase.
// Crie um programa que normalize a frase com .toLowerCase() , percorra caractere por caractere com
// um laço for e exiba os dois totais.

const frase = "JavaScript Moderno na Alura";
const fraseMinuscula = frase.toLowerCase()
const vogais = "aeiou"
let contadorDeVogais = 0
let contadorDeCaracteres = 0

for (let i = 0; i < fraseMinuscula.length; i++) {
    const caractere = fraseMinuscula[i]

    if (caractere === " ") { 
        continue
     }

    if (vogais.includes(caractere)) {
        contadorDeVogais++
    }

    contadorDeCaracteres++
}

console.log(`Total de vogais: ${contadorDeVogais}`)
console.log(`Caracteres (sem espaços): ${contadorDeCaracteres}`)