// Para proteger as regras de negócio de um e-commerce contra valores inválidos, o preço de um
// produto não pode ser alterado diretamente para um valor menor ou igual a zero.
// Crie uma classe Produto com os campos privados #nome e #preco , um get nome() , um get
// preco() e um set preco(novoPreco) que lance um erro ( throw new Error("O preço deve ser
// maior que zero.") ) quando inválido. Teste a alteração inválida dentro de um bloco try/catch .


class Produto {
    #nome;
    #preco;

    constructor(nome, preco) {
        this.#nome = nome;
        this.preco = preco; // Passa pelo setter já na criação
    }

    get nome() {
        return this.#nome;
    }

    get preco() {
        return this.#preco;
    }

    set preco(novoPreco) {
        if (novoPreco <= 0) {
            throw new Error("O preço deve ser maior que zero.");
        }

        this.#preco = novoPreco;
    }
}

const item = new Produto('Monitor 24"', 850);
console.log(`Produto cadastrado: ${item.nome} | Preço: R$ ${item.preco}`);

try {
    item.preco = -50;
} catch (erro) {
    console.log(`Erro ao atualizar preço: ${erro.message}`);
}