// Na entrada de uma conferência de tecnologia, os participantes podem acessar o auditório principal se
// tiverem ingresso VIP ou se o nome estiver na lista de convidados, desde que não tenham pendência
// de credenciamento.
// Crie um programa que utilize os operadores | , & e ! junto ao operador ternário ( ? : ) para
// exibir a mensagem de acesso.

const participante = "Camila";
const ingressoVIP = false;
const naListaConvidados = true;
const possuiPendencia = false;

const liberacao = (ingressoVIP || naListaConvidados) && !possuiPendencia 
    ? "Acesso liberado ao auditório!"
    : "Acesso não liberado ao auditório"

console.log(`${participante}: ${liberacao}!`)