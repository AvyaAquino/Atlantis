import { useState, useEffect } from 'react';
import http from '../http';

interface ClienteAPI {
    id: number;
    nome: string;
}

interface AcomodacaoAPI {
    id: number;
    nomeAcomodacao: string;
    suite: number;
}

interface HospedagemAPI {
    id: number;
    dataEntrada: string;
    cliente: { nome: string };
    acomodacao: { nomeAcomodacao: string };
}

export default function Hospedagens() {
    const [clientes, setClientes] = useState<ClienteAPI[]>([]);
    const [acomodacoes, setAcomodacoes] = useState<AcomodacaoAPI[]>([]);
    const [hospedagens, setHospedagens] = useState<HospedagemAPI[]>([]);

    const [clienteId, setClienteId] = useState<string>('');
    const [acomodacaoId, setAcomodacaoId] = useState<string>('');

    const carregarDados = () => {
        http.get('/clientes')
            .then(response => setClientes(response.data))
            .catch(err => console.error("Error loading clients:", err));

        http.get('/acomodacoes')
            .then(response => setAcomodacoes(response.data))
            .catch(err => console.error("Error loading accommodations:", err));

        http.get('/hospedagens')
            .then(response => setHospedagens(response.data))
            .catch(err => console.error("Error loading hospedagens:", err));
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const handleCheckIn = async () => {
        if (!clienteId || !acomodacaoId) {
            alert("Selecione um Cliente e uma Acomodação!");
            return;
        }

        try {
            await http.post('/hospedagem', {
                clienteId: Number(clienteId),
                acomodacaoId: Number(acomodacaoId)
            });
            
            alert(`Check-in realizado com sucesso!`);
            
            carregarDados();
            
            setClienteId('');
            setAcomodacaoId('');
        } catch (error) {
            console.error(error);
            alert("Erro ao realizar check-in.");
        }
    };

    const handleCheckOut = (id: number) => {
        if (window.confirm("Deseja finalizar esta hospedagem?")) {
            http.delete(`/hospedagem/${id}`)
                .then(() => {
                    alert("Check-out realizado!");
                    carregarDados();
                })
                .catch(err => {
                    console.error(err);
                    alert("Erro ao realizar check-out.");
                });
        }
    };

    return (
        <div className="container">
            <div className="card-header">
                <h2>🔑 Controle de Hospedagens</h2>
            </div>

            <div className="card" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffeeba' }}>
                <h3>🛎️ Realizar Check-in</h3>
                
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    
                    <div className="input-group" style={{ flex: 1, minWidth: '250px' }}>
                        <label htmlFor="selCliente">Cliente Titular</label>
                        <select 
                            id="selCliente"
                            value={clienteId} 
                            onChange={(e) => setClienteId(e.target.value)}
                        >
                            <option value="">Selecione...</option>
                            {clientes.map((cliente) => (
                                <option key={cliente.id} value={cliente.id}>
                                    {cliente.nome}
                                </option>
                            ))}
                            {clientes.length === 0 && <option disabled>Nenhum cliente disponível</option>}
                        </select>
                    </div>

                    <div className="input-group" style={{ flex: 1, minWidth: '250px' }}>
                        <label htmlFor="selAcomodacao">Acomodação</label>
                        <select 
                            id="selAcomodacao"
                            value={acomodacaoId} 
                            onChange={(e) => setAcomodacaoId(e.target.value)}
                        >
                            <option value="">Selecione...</option>
                            {acomodacoes.map((acom) => (
                                <option key={acom.id} value={acom.id}>
                                    {acom.nomeAcomodacao} (Suítes: {acom.suite})
                                </option>
                            ))}
                            {acomodacoes.length === 0 && <option disabled>Nenhuma acomodação disponível</option>}
                        </select>
                    </div>

                    <button 
                        className="btn-primary" 
                        style={{ backgroundColor: '#ffc107', color: '#000' }} 
                        onClick={handleCheckIn}
                    >
                        Confirmar Entrada
                    </button>
                </div>
            </div>

            <h3>Hospedagens Ativas</h3>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Titular</th>
                            <th>Acomodação</th>
                            <th>Data Entrada</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hospedagens.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="empty-state">
                                    Nenhuma hospedagem ativa.
                                </td>
                            </tr>
                        ) : (
                            hospedagens.map((hosp) => (
                                <tr key={hosp.id}>
                                    <td>{hosp.cliente?.nome}</td>
                                    <td>{hosp.acomodacao?.nomeAcomodacao}</td>
                                    <td>{new Date(hosp.dataEntrada).toLocaleDateString()}</td>
                                    <td>
                                        <button className="btn-danger" onClick={() => handleCheckOut(hosp.id)}>
                                            Check-out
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