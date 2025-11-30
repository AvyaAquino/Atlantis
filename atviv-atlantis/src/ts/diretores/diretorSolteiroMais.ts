import ConstrutorAcomodacao from "../construtores/construtorAcomodacao";
import { NomeAcomodacao } from "../enumeracoes/NomeAcomodacao";
import Acomodacao from "../modelos/acomodacao";
import Diretor from "../abstracoes/diretor";

export default class DiretorSolteiroMais extends Diretor<Acomodacao> {

    constructor() {

        super()
        this.construtor = new ConstrutorAcomodacao()

    }

    public construir(): Acomodacao {

        let objetoConstrutor = this.construtor as ConstrutorAcomodacao

        objetoConstrutor.NomeAcomodacao = NomeAcomodacao.SolteiroMais
        objetoConstrutor.CamaCasal = 0
        objetoConstrutor.CamaSolteiro = 1
        objetoConstrutor.Climatizacao = true
        objetoConstrutor.Garagem = 1
        objetoConstrutor.Suite = 1
        objetoConstrutor.QuantidadeDisponivel = 10;

        return objetoConstrutor.construir()
        
    }
}