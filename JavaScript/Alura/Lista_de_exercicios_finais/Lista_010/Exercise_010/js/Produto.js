// Exercício 100 [CRUD #5] — Classe de domínio Produto (campos privados #, getters/setters com throw new Error e calcularValorEstoque)

export default class Produto {
    #nome;
    #categoria;
    #preco;
    #quantidade;

    constructor(nome, categoria, preco, quantidade) {
        this.nome = nome;
        this.categoria = categoria;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    get nome() {
        return this.#nome;
    }

    set nome(valor) {
        const nomeLimpo = String(valor ?? "").trim();
        if (!nomeLimpo) {
            throw new Error("O nome do produto não pode estar vazio.");
        }
        this.#nome = nomeLimpo;
    }

    get categoria() {
        return this.#categoria;
    }

    set categoria(valor) {
        const categoriaLimpa = String(valor ?? "").trim();
        if (!categoriaLimpa) {
            throw new Error("A categoria do produto não pode estar vazia.");
        }
        this.#categoria = categoriaLimpa;
    }

    get preco() {
        return this.#preco;
    }

    set preco(valor) {
        const numero = Number(valor);
        if (isNaN(numero) || numero <= 0) {
            throw new Error("O preço deve ser maior que zero.");
        }
        this.#preco = numero;
    }

    get quantidade() {
        return this.#quantidade;
    }

    set quantidade(valor) {
        const numero = Number(valor);
        if (isNaN(numero) || numero < 0) {
            throw new Error("A quantidade não pode ser negativa.");
        }
        this.#quantidade = numero;
    }

    calcularValorEstoque() {
        return this.#preco * this.#quantidade;
    }
}