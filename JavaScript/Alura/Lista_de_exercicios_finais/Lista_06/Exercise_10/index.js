import Livro from "./Livro.js";
import LivroDigital from "./LivroDigital.js";

const ebook = new LivroDigital("Estruturas de Dados", "Loiane", "PDF");
console.log(ebook.exibirResumo());

ebook.emprestar();
console.log(ebook.exibirResumo());

try {
    const livroInvalido = new Livro("", "Autor Desconhecido");
} catch (erro) {
    console.log(`Erro capturado: ${erro.message}`);
}