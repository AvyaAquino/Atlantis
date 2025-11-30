import { useState, useEffect } from 'react';
import Armazem from '../ts/dominio/armazem';
import  Acomodacao  from '../ts/modelos/acomodacao';

import DiretorCasalSimples from '../ts/diretores/diretorCasalSimples';
import DiretorFamiliaMais from '../ts/diretores/diretorFamiliaMais';
import DiretorFamiliaSimples from '../ts/diretores/diretorFamiliaSimples';
import DiretorFamiliaSuper from '../ts/diretores/diretorFamiliaSuper';
import DiretorSolteiroMais from '../ts/diretores/diretorSolteiroMais';
import DiretorSolteiroSimples from '../ts/diretores/diretorSolteiroSimples';
import { NomeAcomodacao } from '../ts/enumeracoes/NomeAcomodacao';

export default function Acomodacoes() {
    const [acomodacoes, setAcomodacoes] = useState<Acomodacao[]>([]);
    const [tipoSelecionado, setTipoSelecionado] = useState<string>('CasalSimples');

    useEffect(() => {
        setAcomodacoes([...Armazem.InstanciaUnica.Acomodacoes]);
    }, []);

    const handleConstruir = () => {
        let diretor;

        switch (tipoSelecionado) {
            case 'CasalSimples': diretor = new DiretorCasalSimples(); break;
            case 'FamiliaMais': diretor = new DiretorFamiliaMais(); break;
            case 'FamiliaSimples': diretor = new DiretorFamiliaSimples(); break;
            case 'FamiliaSuper': diretor = new DiretorFamiliaSuper(); break;
            case 'SolteiroMais': diretor = new DiretorSolteiroMais(); break;
            case 'SolteiroSimples': diretor = new DiretorSolteiroSimples(); break;
            default: diretor = new DiretorCasalSimples();
        }

        const novaAcomodacao = diretor.construir();
        Armazem.InstanciaUnica.Acomodacoes.push(novaAcomodacao);
        setAcomodacoes([...Armazem.InstanciaUnica.Acomodacoes]);
        
        alert(`Sucesso! ${novaAcomodacao.NomeAcomodacao} criada.`);
    };

    const handleExcluir = (item: Acomodacao) => {
        const index = Armazem.InstanciaUnica.Acomodacoes.indexOf(item);
        if (index > -1) {
            Armazem.InstanciaUnica.Acomodacoes.splice(index, 1);
            setAcomodacoes([...Armazem.InstanciaUnica.Acomodacoes]);
        }
    }

    return (
        <div className="container">
            <div className="card-header">
                <h2>🛏️ Gestão de Acomodações</h2>
            </div>

            <div className="card" style={{ backgroundColor: '#f0f8ff', border: '1px solid #cce7ff' }}>
                <h3>🏗️ Construir Nova Acomodação</h3>
                <p>Selecione o padrão de construção desejado. O sistema definirá camas, climatização e suítes automaticamente.</p>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '15px', alignItems: 'flex-end' }}>
                    <div className="input-group" style={{ flex: 1 }}>
                        <label htmlFor="tipoAcomodacao">Tipo de Acomodação</label>
                        <select 
                            id="tipoAcomodacao" 
                            value={tipoSelecionado} 
                            onChange={(e) => setTipoSelecionado(e.target.value)}
                        >
                            <option value="CasalSimples">Casal Simples</option>
                            <option value="FamiliaSimples">Família Simples</option>
                            <option value="FamiliaMais">Família Mais</option>
                            <option value="FamiliaSuper">Família Super</option>
                            <option value="SolteiroSimples">Solteiro Simples</option>
                            <option value="SolteiroMais">Solteiro Mais</option>
                        </select>
                    </div>
                    <button className="btn-primary" onClick={handleConstruir}>
                        + Construir
                    </button>
                </div>
            </div>

            {/* Lista de Acomodações */}
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Descrição</th>
                            <th>Cama Solteiro</th>
                            <th>Cama Casal</th>
                            <th>Suítes</th>
                            <th>Climatização</th>
                            <th>Garagem</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {acomodacoes.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="empty-state">
                                    Nenhuma acomodação construída.
                                </td>
                            </tr>
                        ) : (
                            acomodacoes.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.NomeAcomodacao}</td>
                                    
                                    <td>{item.CamaSolteiro.toString()}</td>
                                    <td>{item.CamaCasal.toString()}</td>
                                    <td>{item.Suite.toString()}</td>
                                    
                                    <td>{item.Climatizacao ? 'Sim ❄️' : 'Não'}</td>
                                    
                                    <td>{item.Garagem.toString()}</td>
                                    
                                    <td>
                                        <button className="btn-danger" onClick={() => handleExcluir(item)}>
                                            X
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}