import { useState, useEffect } from 'react';
import http from '../http';

import DiretorCasalSimples from '../ts/diretores/diretorCasalSimples';
import DiretorFamiliaMais from '../ts/diretores/diretorFamiliaMais';
import DiretorFamiliaSimples from '../ts/diretores/diretorFamiliaSimples';
import DiretorFamiliaSuper from '../ts/diretores/diretorFamiliaSuper';
import DiretorSolteiroMais from '../ts/diretores/diretorSolteiroMais';
import DiretorSolteiroSimples from '../ts/diretores/diretorSolteiroSimples';

export default function Acomodacoes() {
    const [acomodacoes, setAcomodacoes] = useState<any[]>([]);
    const [tipoSelecionado, setTipoSelecionado] = useState<string>('CasalSimples');

    const carregarAcomodacoes = () => {
        http.get('/acomodacoes')
            .then(response => {
                setAcomodacoes(response.data);
            })
            .catch(error => {
                console.error("Erro ao listar acomodações:", error);
            });
    };

    useEffect(() => {
        carregarAcomodacoes();
    }, []);

    const handleConstruir = async () => {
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

        const objetoConstruido = diretor.construir();

        const payload = {
            nomeAcomodacao: objetoConstruido.NomeAcomodacao,
            camaSolteiro: objetoConstruido.CamaSolteiro,
            camaCasal: objetoConstruido.CamaCasal,
            suite: objetoConstruido.Suite,
            climatizacao: objetoConstruido.Climatizacao,
            garagem: objetoConstruido.Garagem
        };

        try {
            await http.post('/acomodacao', payload);
            
            alert(`Sucesso! ${payload.nomeAcomodacao} criada e salva no banco.`);
            
            carregarAcomodacoes();
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar acomodação no servidor.");
        }
    };

    const handleExcluir = (id: number) => {
        if (window.confirm("Tem certeza que deseja excluir esta acomodação?")) {
            http.delete(`/acomodacao/${id}`)
                .then(() => {
                    carregarAcomodacoes();
                })
                .catch(error => {
                    console.error(error);
                    alert("Erro ao excluir. Verifique se ela não está vinculada a uma hospedagem.");
                });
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

            {/* Lista de Acomodações vindo da API */}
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
                                    Nenhuma acomodação encontrada no banco de dados.
                                </td>
                            </tr>
                        ) : (
                            acomodacoes.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.nomeAcomodacao}</td>
                                    
                                    <td>{item.camaSolteiro}</td>
                                    <td>{item.camaCasal}</td>
                                    <td>{item.suite}</td>
                                    
                                    <td>{item.climatizacao ? 'Sim ❄️' : 'Não'}</td>
                                    
                                    <td>{item.garagem}</td>
                                    
                                    <td>
                                        <button className="btn-danger" onClick={() => handleExcluir(item.id)}>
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