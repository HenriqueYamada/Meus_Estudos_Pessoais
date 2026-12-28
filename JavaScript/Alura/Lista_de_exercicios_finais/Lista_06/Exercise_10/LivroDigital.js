import Livro from "./Livro.js";

class LivroDigital extends Livro {
    constructor(titulo, autor, formato) {
        super(titulo, autor);
        this.formato = formato;
    }

    exibirResumo() {
        const status = this.disponivel ? "Sim" : "Não";
        return `${this.titulo}\n${this.autor} [${this.formato}] | Disponível: ${status}`;
    }
}

export default LivroDigital;