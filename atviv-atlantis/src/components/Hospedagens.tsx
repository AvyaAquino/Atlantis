import { useState, useEffect } from 'react';
import Armazem from '../ts/dominio/armazem';
import { Hospedagem } from '../ts/modelos/hospedagem'; 
import Cliente from '../ts/modelos/cliente';
import  Acomodacao  from '../ts/modelos/acomodacao';

export default function Hospedagens() {
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [acomodacoes, setAcomodacoes] = useState<Acomodacao[]>([]);
    
    const [hospedagens, setHospedagens] = useState<Hospedagem[]>([]);

    const [clienteIndex, setClienteIndex] = useState<number>(0);
    const [acomodacaoIndex, setAcomodacaoIndex] = useState<number>(0);

    useEffect(() => {
        setClientes([...Armazem.InstanciaUnica.Clientes]);
        setAcomodacoes([...Armazem.InstanciaUnica.Acomodacoes]);
        setHospedagens([...Armazem.InstanciaUnica.Hospedagem]);
    }, []);

    const handleCheckIn = () => {
        if (clientes.length === 0) {
            alert("Você precisa cadastrar Clientes primeiro!");
            return;
        }
        if (acomodacoes.length === 0) {
            alert("Você precisa construir Acomodações primeiro!");
            return;
        }

        const clienteSelecionado = clientes[clienteIndex];
        const acomodacaoSelecionada = acomodacoes[acomodacaoIndex];

        const novaHospedagem = new Hospedagem(clienteSelecionado, acomodacaoSelecionada);
        
        Armazem.InstanciaUnica.Hospedagem.push(novaHospedagem);
        setHospedagens([...Armazem.InstanciaUnica.Hospedagem]);
        
        alert(`Check-in realizado com sucesso!`);
    };

    const handleCheckOut = (item: Hospedagem) => {
        const index = Armazem.InstanciaUnica.Hospedagem.indexOf(item);
        if (index > -1) {
            Armazem.InstanciaUnica.Hospedagem.splice(index, 1);
            setHospedagens([...Armazem.InstanciaUnica.Hospedagem]);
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
                            value={clienteIndex} 
                            onChange={(e) => setClienteIndex(Number(e.target.value))}
                        >
                            {clientes.map((cliente, index) => (
                                <option key={index} value={index}>
                                    {cliente.Nome}
                                </option>
                            ))}
                            {clientes.length === 0 && <option value="-1">Nenhum cliente disponível</option>}
                        </select>
                    </div>

                    <div className="input-group" style={{ flex: 1, minWidth: '250px' }}>
                        <label htmlFor="selAcomodacao">Acomodação</label>
                        <select 
                            id="selAcomodacao"
                            value={acomodacaoIndex} 
                            onChange={(e) => setAcomodacaoIndex(Number(e.target.value))}
                        >
                            {acomodacoes.map((acom, index) => (
                                <option key={index} value={index}>
                                    {acom.NomeAcomodacao} (Suítes: {acom.Suite.toString()})
                                </option>
                            ))}
                            {acomodacoes.length === 0 && <option value="-1">Nenhuma acomodação disponível</option>}
                        </select>
                    </div>

                    <button className="btn-primary" style={{ backgroundColor: '#ffc107', color: '#000' }} onClick={handleCheckIn}>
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
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hospedagens.length === 0 ? (
                            <tr>
                                <td colSpan={3} className="empty-state">
                                    Nenhuma hospedagem ativa.
                                </td>
                            </tr>
                        ) : (
                            hospedagens.map((hosp, index) => (
                                <tr key={index}>
                                    <td>{hosp.Cliente.Nome}</td>
                                    <td>{hosp.Acomodacao.NomeAcomodacao}</td>
                                    <td>
                                        <button className="btn-danger" onClick={() => handleCheckOut(hosp)}>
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