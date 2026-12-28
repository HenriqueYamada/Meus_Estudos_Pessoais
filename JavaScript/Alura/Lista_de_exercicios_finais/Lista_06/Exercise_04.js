// Uma indústria registra em um objeto quantos dias uma máquina ficou parada por mês para
// manutenção. Ao final do semestre, o gerente precisa saber o total de dias parados, quantos meses
// tiveram parada e se o limite anual de 20 dias foi ultrapassado.
// Crie um programa que percorra as chaves do objeto usando for. in para calcular e exibir o
// relatório completo.

const manutencao = {
    jan: 2,
    fev: 0,
    mar: 5,
    abr: 4,
    mai: 0,
    jun: 7
};

let totalDias = 0;
let mesesComManutencao = 0;

for (const mes in manutencao) {
    const dias = manutencao[mes];
    totalDias += dias;

    if (dias > 0) {
        mesesComManutencao++;
    }
}

const status = totalDias > 20
    ? "Limite anual ultrapassado"
    : "Dentro do limite anual";

console.log(`Total de dias parados: ${totalDias}`);
console.log(`Meses com manutenção registrada: ${mesesComManutencao}`);
console.log(`Status: ${status}`);