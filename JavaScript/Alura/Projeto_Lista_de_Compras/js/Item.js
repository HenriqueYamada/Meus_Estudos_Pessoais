export default class Item {
  constructor({ id = null, nome, quantidade = 1, preco = 0, categoria = "Outros", comprado = false } = {}) {
    this.id = id === "" ? null : id;
    this.nome = String(nome ?? "").trim();
    this.quantidade = Number(quantidade);
    this.preco = Number(preco);
    this.categoria = categoria || "Outros";
    this.comprado = comprado === true || comprado === "true";

    this.validar();
  }

  validar() {
    if (!this.nome) {
      throw new Error("Informe o nome do item.");
    }
    if (!Number.isFinite(this.quantidade) || this.quantidade <= 0) {
      throw new Error("A quantidade deve ser maior que zero.");
    }
    if (!Number.isFinite(this.preco) || this.preco < 0) {
      throw new Error("O preço deve ser zero ou um número positivo.");
    }
  }

  calcularSubtotal() {
    return this.quantidade * this.preco;
  }

  alternarComprado() {
    this.comprado = !this.comprado;
    return this.comprado;
  }

  toJSON() {
    const { id, ...dados } = this;
    return id === null ? dados : { id, ...dados };
  }

  static formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
}
