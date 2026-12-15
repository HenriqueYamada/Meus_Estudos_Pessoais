// Você está desenvolvendo a regra de checkout de uma loja nacional. O frete base depende da região
// ( "Sudeste" : R$ 15, "Sul" : R$ 20, "Nordeste" : R$ 28, outras regiões válidas: R$ 35). Se o pedido
// pesar mais de 5 kg, soma-se R$ 10 de taxa adicional. Porém, se o valor da compra for igual ou maior
// que R$ 300 ou o cliente possuir cupom de frete grátis, o frete cai para R$ 0. Além disso, compras
// acima de R$ 200 recebem 10% de desconto nos produtos.
// Crie um programa usando switch e if/else que calcule o desconto nos produtos, o valor final
// do frete e o total a pagar.

const regiao = "Sul";
const valorProdutos = 250;
const pesoKg = 6.5;
const temCupomFreteGratis = false;

const regioesValidas = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
const fretes = {
    Sudeste: 15,
    Sul: 20,
    Nordeste: 28
};

if (!regioesValidas.includes(regiao)) {
    console.log("Região inválida para entrega.");
} else {
    // 1. Cálculo do desconto
    const desconto = valorProdutos > 200 ? valorProdutos * 0.10 : 0;

    // 2. Cálculo do frete
    let frete = 0;
    const temFreteGratis = valorProdutos >= 300 || temCupomFreteGratis;

    if (!temFreteGratis) {
        frete = regiao in fretes ? fretes[regiao] : 35;

        if (pesoKg > 5) {
            frete += 10;
        }
    }

    // 3. Total e exibição formatada
    const precoFinal = valorProdutos - desconto + frete;

    console.log(`Produtos: R$ ${valorProdutos.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)}`);
    console.log(`Frete (${regiao}): R$ ${frete.toFixed(2)}`);
    console.log(`Total final a pagar: R$ ${precoFinal.toFixed(2)}`);
}