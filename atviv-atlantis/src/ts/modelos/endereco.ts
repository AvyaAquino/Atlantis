import type { Prototipo } from "../interfaces/prototipo";

export default class Endereco implements Prototipo {
    private rua: string
    private bairro: string
    private cidade: string
    private estado: string
    private pais: string
    private codigoPostal: string

    constructor(rua: string, bairro: string, cidade: string, estado: string, pais: string, codigoPostal: string) {
        this.rua = rua
        this.bairro = bairro
        this.cidade = cidade
        this.estado = estado
        this.pais = pais
        this.codigoPostal = codigoPostal
    }

    public get Rua() {
        return this.rua
    }
    public get Bairro() {
        return this.bairro
    }
    public get Cidade() {
        return this.cidade
    }
    public get Estado() {
        return this.estado
    }
    public get Pais() {
        return this.pais
    }
    public get CodigoPostal() {
        return this.codigoPostal
    }

    public clonar(): Prototipo {
        let endereco = new Endereco(this.rua, this.bairro, this.cidade, this.estado, this.pais, this.codigoPostal)
        return endereco
    }

    public setRua(rua: string): void {
        this.rua = rua
    }
    public setBairro(bairro: string): void {
        this.bairro = bairro
    }
    public setCidade(cidade: string): void {
        this.cidade = cidade
    }
    public setEstado(estado: string): void {
        this.estado = estado
    }
    public setPais(pais: string): void {
        this.pais = pais
    }
    public setCodigoPostal(codigoPostal: string): void {
        this.codigoPostal = codigoPostal
    }
}