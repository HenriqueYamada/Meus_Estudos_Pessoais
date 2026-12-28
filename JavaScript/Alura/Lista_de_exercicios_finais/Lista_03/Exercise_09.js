// Para proteger a conta dos clientes, um sistema bancário permite no máximo 3 tentativas de senha. Se
// o usuário acertar dentro do limite, o acesso é liberado imediatamente; se errar 3 vezes seguidas, a
// conta é bloqueada.
// Crie um programa que percorra a lista de tentativas simuladas, valide cada senha e interrompa o
// processo ao acertar ou ao atingir 3 falhas.

const senhaCorreta = "alura2026";
const tentativas = ["123456", "admin", "js2025", "alura2026"];

let index = 0

while (index !== 3) {
    if (tentativas[index] !== senhaCorreta) {
        console.log(`Tentativa ${index + 1}: Senha incorreta.`)
        index++
        continue
    }
    
    console.log("Acesso liberado!")
    break
}

if (index === 3) {
    console.log("Conta bloqueada por excesso de tentativas!")
}