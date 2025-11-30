import { useState, useEffect } from 'react';
import http from '../http';

export default function Home() {
    const [totalClientes, setTotalClientes] = useState(0);
    const [totalAcomodacoes, setTotalAcomodacoes] = useState(0);
    const [totalHospedagens, setTotalHospedagens] = useState(0);

    useEffect(() => {
        const carregarDados = async () => {
            try {
                const [resCli, resAco, resHosp] = await Promise.all([
                    http.get('/clientes'),
                    http.get('/acomodacoes'),
                    http.get('/hospedagens')
                ]);

                setTotalClientes(resCli.data.length);
                setTotalAcomodacoes(resAco.data.length);
                setTotalHospedagens(resHosp.data.length);

            } catch (error) {
                console.error("Erro ao carregar dados da dashboard:", error);
            }
        };

        carregarDados();
    }, []);

    const acomodacoesOcupadas = totalHospedagens;
    const acomodacoesLivres = Math.max(0, totalAcomodacoes - acomodacoesOcupadas);

    return (
        <div className="container">
            <h1>🌊 Bem-vindo ao Atlantis Water Park</h1>
            <p style={{ fontSize: '2.1em', color: '#1b1b1bff' }}>
                Visão geral do sistema de gerenciamento do parque.
            </p>

            <div className="dashboard-grid">
                
                <div className="dashboard-card card-clientes">
                    <div className="card-icon">👥</div>
                    <div className="card-title">Total de Clientes</div>
                    <div className="card-value">{totalClientes}</div>
                    <div className="card-subtext">Hóspedes cadastrados no sistema</div>
                </div>

                <div className="dashboard-card card-acomodacoes">
                    <div className="card-icon">🛏️</div>
                    <div className="card-title">Status das Acomodações</div>
                    <div className="card-value">{acomodacoesLivres} <span style={{fontSize: '0.5em', color:'#666'}}>Livres</span></div>
                    <div className="card-subtext">
                        De um total de <strong>{totalAcomodacoes}</strong> quartos construídos.<br/>
                        <span style={{color: '#d90429', fontWeight: 'bold'}}>{acomodacoesOcupadas} em uso agora.</span>
                    </div>
                </div>

                <div className="dashboard-card card-hospedagens">
                    <div className="card-icon">🔑</div>
                    <div className="card-title">Hospedagens Ativas</div>
                    <div className="card-value">{totalHospedagens}</div>
                    <div className="card-subtext">Check-ins realizados e ativos no momento</div>
                </div>

            </div>
        </div>
    );
}