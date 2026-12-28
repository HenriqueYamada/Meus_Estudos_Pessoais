// Um sistema de cadastro guarda a data de nascimento dos usuários no formato "AAAA-MM-DD" e
// precisa de um método próprio dentro do objeto para calcular a idade atual automaticamente.
// Adicione ao objeto usuario um método calculaIdade() que utilize this.nascimento , .slice(0,
// 4) , parseInt() e new Date().getFullYear() para retornar a idade calculada.

 const usuario = {
    nome: "Henrique",
    nascimento: "1998-05-12",

    calculaIdade() {
        const anoNascimento = parseInt(this.nascimento.slice(0, 4));
        const anoAtual = new Date().getFullYear();

        return anoAtual - anoNascimento;
    }
};

console.log(`${usuario.nome} tem ${usuario.calculaIdade()} anos.`);