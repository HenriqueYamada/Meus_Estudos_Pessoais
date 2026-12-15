// Um aplicativo de previsão do tempo recebe temperaturas em graus Celsius, mas precisa exibi-las também em Fahrenheit e Kelvin para pesquisadores internacionais, além de calcular a média ponderada de três medições do dia (manhã peso 2, tarde peso 3, noite peso 5). Crie um programa que converta a temperatura da tarde para Fahrenheit ( + 273.15 ), e calcule a média ponderada do dia.

const tempManha = 20;
const tempTarde = 30;
const tempNoite = 22;

const pesoManha = 2
const pesoTarde = 3
const pesoNoite = 5

const fahrenheit = (tempTarde * 1.8) + 32
const kelvin = tempTarde + 273.15
const mediaPonderada = ((tempManha * pesoManha) + (tempNoite * pesoNoite) + (tempTarde * pesoTarde)) / (pesoManha + pesoNoite + pesoTarde)

console.log(`Tarde em Fahrenheit: ${fahrenheit}°F`)
console.log(`Tarde em Kelvin: ${kelvin} K`)
console.log(`Média ponderada do dia: ${mediaPonderada}°C`)