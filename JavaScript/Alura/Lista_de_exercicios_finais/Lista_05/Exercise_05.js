// Em JavaScript, atribuir um array a outra variável copia apenas a referência na memória. Para listas
// simples, .slice() resolve; porém, quando há arrays dentro de arrays (matrizes), é necessário fazer
// uma cópia profunda recursiva para que alterações na cópia não afetem o original.
// Crie uma função copiaArray(arr) usando .map() e Array.isArray() que realize a cópia
// profunda recursiva. Teste alterando um elemento interno da cópia e prove que o array original
// permaneceu intacto.

function copiaArray(arr) {
    return arr.map((item) => {
        if (Array.isArray(item)) {
            return copiaArray(item);
        }

        return item;
    });
}

const matrizOriginal = [1, [2, 3], [4, [5, 6]]];
const matrizCopia = copiaArray(matrizOriginal);
matrizCopia[1][0] = 99;

console.log("Original: ", matrizOriginal)
console.log("Cópia alterada: ", matrizCopia)