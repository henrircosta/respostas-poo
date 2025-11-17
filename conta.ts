// Aluno: José Henrique Rodrigues Costa

import { Operacao } from "./operacao";
import { Cliente } from "./cliente";

export class Conta {
    private _id: number;
    private _numero: string;
    private _saldo: number;
    private _cliente!: Cliente;
    private _dataDeAbertura: Date;
    private _operacoes: Operacao[];
    private _limite: number;
    private _idOperacaoAtual: number;

    constructor(numero: string, saldo: number, limite: number) {
        this._id = 0;
        this._numero = numero;
        this._saldo = saldo;
        this._dataDeAbertura = new Date();
        this._operacoes = [];
        this._limite = limite;
        this._idOperacaoAtual = 1;
    }

    sacar(valor: number): Operacao {
        if (this._saldo - valor >= -this._limite) {
            this._saldo = this._saldo - valor;
            const operacao = new Operacao(this._idOperacaoAtual++, this, "DÉBITO", valor, `Saque na conta ${this._numero}`);
            this._operacoes.unshift(operacao);
            return operacao;
        } else {
            const operacao = new Operacao(this._idOperacaoAtual++, this, "FALHA", valor, "Saque não autorizado: limite de saldo excedido");
            this._operacoes.unshift(operacao);
            return operacao;
        }
    }

    depositar(valor: number): Operacao {
        this._saldo = this._saldo + valor;
        const operacao = new Operacao(this._idOperacaoAtual++, this, "CRÉDITO", valor, `Depósito na conta ${this._numero}`);
        this._operacoes.unshift(operacao);
        return operacao;
    }

    transferir(contaDestino: Conta, valor: number): Operacao[] {
        if (this._saldo - valor >= -this._limite) {
            this._saldo = this._saldo - valor;
            contaDestino._saldo = contaDestino._saldo + valor;
            
            const operacaoOrigem = new Operacao(this._idOperacaoAtual++, this, "DÉBITO", valor, `Transferência para conta ${contaDestino.numero}`);
            const operacaoDestino = new Operacao(contaDestino._idOperacaoAtual++, contaDestino, "CRÉDITO", valor, `Transferência recebida da conta ${this._numero}`);
            
            this._operacoes.unshift(operacaoOrigem);
            contaDestino._operacoes.unshift(operacaoDestino);
            
            return [operacaoOrigem, operacaoDestino];
        } else {
            const operacaoFalha = new Operacao(this._idOperacaoAtual++, this, "FALHA", valor, "Falha na transferência: saque não autorizado (limite excedido)");
            this._operacoes.unshift(operacaoFalha);
            return [operacaoFalha];
        }
    }

    get saldo(): number {
        return this._saldo;
    }

    get numero(): string {
        return this._numero;
    }

    set id(umId: number) {
        this._id = umId;
    }

    get id(): number {
        return this._id;
    }

    get cliente(): Cliente {
        return this._cliente;
    }

    set cliente(umCliente: Cliente) {
        if (umCliente) {
            this._cliente = umCliente;
        }
    }

    get operacoes(): Operacao[] {
        return this._operacoes;
    }

    set limite(valor: number) {
        this._limite = valor;
    }

    get limite(): number {
        return this._limite;
    }

    get dataDeAbertura(): Date {
        return this._dataDeAbertura;
    }
}