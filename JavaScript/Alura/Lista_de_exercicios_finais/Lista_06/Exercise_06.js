// Para dar o primeiro passo em Programação Orientada a Objetos, você vai modelar uma conta bancária
// simples usando uma class com constructor e métodos de movimentação.
// Crie a classe ContaBancaria com as propriedades titular e saldo (padrão 0 ), e os métodos
// depositar(valor) e sacar(valor) (que só permite o saque se houver saldo suficiente).

class ContaBancaria {
    constructor(titular, saldo = 0) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(valor) {
        this.saldo += valor;
        console.log(
            `Depósito de R$ ${valor.toFixed(2)} realizado. Saldo: R$ ${this.saldo.toFixed(2)}`
        );
    }

    sacar(valor) {
        if (valor > this.saldo) {
            console.log(`Saldo insuficiente para saque de R$ ${valor.toFixed(2)}.`);
            return;
        }

        this.saldo -= valor;
        console.log(
            `Saque de R$ ${valor.toFixed(2)} realizado. Saldo: R$ ${this.saldo.toFixed(2)}`
        );
    }
}

const conta = new ContaBancaria("Juliana", 200);
conta.depositar(150);
conta.sacar(500);
conta.sacar(100);