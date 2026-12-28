// Um desafio clássico de algoritmos em entrevistas técnicas consiste em identificar se uma palavra ou
// frase é um palíndromo — ou seja, se pode ser lida da mesma forma de trás para frente,
// desconsiderando espaços e letras maiúsculas.
// Crie um programa que remova os espaços com .replaceAll(" ", "") , converta para minúsculas
// com .toLowerCase() , inverta o texto manualmente com um laço for decrescente e informe se a
// frase original é ou não um palíndromo.

const texto = "Luz Azul";
const textoNormalizado = texto.replaceAll(" ", "").toLowerCase();

if (textoNormalizado.length === 0) {
    console.log("Informe uma palavra ou frase válida.");
} else {
    let textoInvertido = "";

    for (let i = textoNormalizado.length - 1; i >= 0; i--) {
        textoInvertido += textoNormalizado[i];
    }

    console.log(textoNormalizado)
    console.log(textoInvertido)

    if (textoNormalizado === textoInvertido) {
        console.log(`"${texto}" é um palíndromo!`);
    } else {
        console.log(`"${texto}" não é um palíndromo.`);
    }
}