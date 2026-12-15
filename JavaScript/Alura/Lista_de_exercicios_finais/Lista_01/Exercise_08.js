// Você está desenvolvendo uma calculadora residencial para ajudar moradores a estimar o gasto mensal
// de energia de um eletrodoméstico, além de validar a potência elétrica máxima suportada por um
// circuito usando potenciação ( * ).
// Crie um programa que calcule o consumo mensal em kWh ( (watts * horasPorDia * 30) / 1000 ),
// o custo mensal em reais e a potência máxima do circuito dada por corrente * 2 *
// resistencia .

const potenciaWatts = 1500;
const horasPorDia = 2;
const tarifaKwh = 0.85;
const corrente = 10;
const resistencia = 2;

const consumoMensal = (potenciaWatts * horasPorDia * 30) / 1000
const custoMensal = consumoMensal * tarifaKwh
const potenciaMaxima = (corrente ** 2) * resistencia

console.log(`Consumo mensal: ${consumoMensal} kWh`)
console.log(`Custo estimado: R$ ${custoMensal}`)
console.log(`Potência máxima do circuito: ${potenciaMaxima} W`)