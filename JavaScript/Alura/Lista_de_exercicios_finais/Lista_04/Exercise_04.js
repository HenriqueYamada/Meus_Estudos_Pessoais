// Um painel de cronometragem precisa gerar sequências numéricas flexíveis: às vezes o técnico quer
// contar de forma crescente (ex.: 4 até 20 de 3 em 3) e, em outras ocasiões, de forma decrescente (ex.:
// 15 até 3 de 3 em 3).
// Crie uma função contador(inicio, fim, incremento) que identifique automaticamente se a
// contagem é crescente ou decrescente e exiba os valores na mesma linha separados por > .

function contador(inicio, fim, incremento) {
    let resultado = "";

    if (inicio < fim) {
        for (let i = inicio; i <= fim; i += incremento) {
            resultado += `${i} > `;
        }
    } else {
        for (let i = inicio; i >= fim; i -= incremento) {
            resultado += `${i} > `;
        }
    }

    console.log(resultado + "FIM");
}

contador(4, 20, 3);
contador(15, 3, 3);