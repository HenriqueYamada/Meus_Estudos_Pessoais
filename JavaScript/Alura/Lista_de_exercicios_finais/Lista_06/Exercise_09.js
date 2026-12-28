// Em uma escola online, tanto usuários comuns quanto administradores compartilham dados básicos
// (nome, email e exibição de informações), mas o administrador possui permissões extras como criar
// novos cursos.
// Crie a classe base Usuario (com método exibirInfos() e um método estático static
// resumoGenerico(nome, email) ) e a subclasse Admin extends Usuario utilizando super(nome,
// email) e o método próprio criarCurso(nomeCurso, qtdVagas) .

class Usuario {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
    }

    exibirInfos() {
        return `${this.nome}, ${this.email}`;
    }

    static resumoGenerico(nome, email) {
        return `${nome}, ${email}`;
    }
}

class Admin extends Usuario {
    constructor(nome, email) {
        super(nome, email);
    }

    criarCurso(nomeCurso, qtdVagas) {
        return `Curso ${nomeCurso} criado com ${qtdVagas} vagas.`;
    }
}

console.log(Usuario.resumoGenerico("Cassio", "c@c.com"));

const admin = new Admin("Rodrigo", "r@r.com");
console.log(admin.exibirInfos());
console.log(admin.criarCurso("JavaScript POO", 25));