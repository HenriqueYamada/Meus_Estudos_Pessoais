// Em um centro de distribuição, a esteira lê os códigos das encomendas que chegam. Códigos inválidos
// (menores ou iguais a zero) devem ser ignorados com continue , e a esteira deve encerrar o turno
// com break assim que 4 encomendas válidas forem processadas.
// Crie um programa que simule a triagem da esteira seguindo essas regras.

const encomendas = [104, -2, 209, 0, 315, 422, 510, 618];
const encomendasAceitas = []

for (const encomenda of encomendas) {
    if (encomenda <= 0) {
        console.log(`Código inválido (${encomenda}), ignorado.`)
        continue
    }

    console.log(`Encomenda processada: ${encomenda}`)
    encomendasAceitas.push(encomenda)

    if (encomendasAceitas.length >= 4) {
        console.log(`Limite de 4 encomendas válidas atingido!`)
        break
    }
}