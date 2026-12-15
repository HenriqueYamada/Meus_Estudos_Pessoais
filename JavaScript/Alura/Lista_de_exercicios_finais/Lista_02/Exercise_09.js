// Em um software de engenharia civil, três medidas de viga só formam um triângulo válido se a soma de
// quaisquer dois lados for estritamente maior que o terceiro lado. Quando válido, ele pode ser
// Equilátero (3 lados iguais), Isósceles (2 lados iguais) ou Escaleno (todos diferentes).
// Crie um programa que primeiro valide se os lados formam um triângulo e, em caso positivo, exiba sua
// classificação geométrica

const ladoA = 7;
const ladoB = 7;
const ladoC = 10;

const ehTrianguloValido =
    ladoA < ladoB + ladoC &&
    ladoB < ladoA + ladoC &&
    ladoC < ladoA + ladoB;

if (!ehTrianguloValido) {
    console.log("Não é um triângulo");
} else if (ladoA === ladoB && ladoA === ladoC) {
    console.log("Triângulo Equilátero");
} else if (ladoA !== ladoB && ladoA !== ladoC && ladoB !== ladoC) {
    console.log("Triângulo Escaleno");
} else {
    console.log("Triângulo Isósceles");
}