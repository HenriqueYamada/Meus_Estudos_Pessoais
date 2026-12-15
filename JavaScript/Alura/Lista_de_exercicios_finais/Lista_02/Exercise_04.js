// Uma plataforma de streaming exibe os benefícios disponíveis na conta do usuário de acordo com o
// nível do plano contratado: "free" , "premium" ou "super premium" .
// Crie um programa utilizando a estrutura switch / case / default que identifique o plano e exiba a
// descrição correspondente ou uma mensagem de plano desconhecido.

const plano = "super premium";

switch (plano.toLocaleLowerCase()) {
    case "free":
        console.log(`Plano selecionado: ${plano}`)
        console.log(`Benefício: Acesso total`)
        break

    case "premium":
        console.log(`Plano selecionado: ${plano}`)
        console.log(`Benefício: Acesso total em 4K`)
        break
    
    case "super premium":
        console.log(`Plano selecionado: ${plano}`)
        console.log(`Benefício: Acesso total em 4K e bônus exclusivos`)
        break

    default:
        console.log(`Plano desconhecido`)
}