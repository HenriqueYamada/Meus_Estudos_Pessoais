import Produto from "./Produto.js";

const p = new Produto("Teclado", "Periféricos", 200, 3);
console.log(p.nome, p.calcularValorEstoque()); 

try {
    const invalido = new Produto("Mouse", "Periféricos", -10, 5);
    console.log(invalido);
} catch (erro) {
    console.error("Validação funcionou:", erro.message);
}