// Para consolidar POO e organização de arquivos com Módulos ES6 ( import / export default ), você
// vai estruturar um pequeno catálogo de biblioteca dividido em três arquivos.
// Implemente: (1) Livro.js com campos privados #titulo , #autor e #disponivel , getters e um
// set titulo(novo) que lance erro se vazio; (2) LivroDigital.js herdando de Livro com
// extends / super e adicionando a propriedade formato ; e (3) index.js importando as classes,
// realizando um empréstimo e capturando um erro de título vazio com try/catch .

class Livro {
    #titulo;
    #autor;
    #disponivel;

    constructor(titulo, autor) {
        this.titulo = titulo; // passa pelo setter para validar já na criação
        this.#autor = autor;
        this.#disponivel = true;
    }

    get titulo() {
        return this.#titulo;
    }

    get autor() {
        return this.#autor;
    }

    get disponivel() {
        return this.#disponivel;
    }

    set titulo(novo) {
        if (!novo || novo.trim() === "") {
            throw new Error("O título não pode ser vazio.");
        }
        this.#titulo = novo;
    }

    emprestar() {
        if (this.#disponivel) {
            this.#disponivel = false;
        }
    }

    exibirResumo() {
        const status = this.#disponivel ? "Sim" : "Não";
        return `${this.#titulo}\n${this.#autor} | Disponível: ${status}`;
    }
}

export default Livro;