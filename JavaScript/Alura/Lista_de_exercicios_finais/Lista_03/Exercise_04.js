// Você está programando o painel de monitoramento de uma estufa agrícola. A cada hora, um sensor
// envia a leitura da temperatura. Se a temperatura ultrapassar 35°C, o sistema deve disparar um alerta
// e interromper a leitura imediatamente para evitar danos às plantas.
// Crie um programa que percorra a lista de temperaturas registradas, exiba cada leitura normal e pare o
// processamento com break assim que encontrar uma temperatura acima de 35°C.

const leituras = [24, 27, 31, 36, 29, 38];

for (const leitura of leituras) {
    if (leitura > 35) {
        console.log(`Alerta! Temperatura crítica detectada: ${leitura}°C. Monitoramento encerrado.`);
        break;
    }

    console.log(`Leitura normal: ${leitura}°C`);
}