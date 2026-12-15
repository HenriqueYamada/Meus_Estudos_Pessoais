// Um aplicativo de saúde calcula o Índice de Massa Corporal ( peso / (altura * 2) ) e classifica o
// resultado em quatro faixas: Abaixo do peso (< 18.5), Peso normal (18.5 a 24.9), Sobrepeso (25.0 a
// 29.9) e Obesidade (≥ 30).
// Crie um programa que calcule o IMC com duas casas decimais e exiba a classificação exata.

const peso = 78;
const altura = 1.75;

if (peso <= 0 || altura <= 0) {
    console.log("Peso e altura devem ser maiores que zero.");
} else {
    const imc = peso / (altura ** 2);
    console.log(`IMC calculado: ${imc.toFixed(2)}`);

    if (imc < 18.5) {
        console.log("Classificação: Abaixo do peso");
    } else if (imc < 25) {
        console.log("Classificação: Peso normal");
    } else if (imc < 30) {
        console.log("Classificação: Sobrepeso");
    } else {
        console.log("Classificação: Obesidade");
    }
}