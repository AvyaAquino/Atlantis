import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../http'; // Nossa conexão API
import { TipoDocumento } from '../ts/enumeracoes/TipoDocumento';

interface ClienteAPI {
    id: number;
    nome: string;
    nomeSocial: string;
    documentos: { numero: string; tipo: string }[];
    dependentes: any[]; 
}

export default function Clientes() {
    const navigate = useNavigate();
    const [clientes, setClientes] = useState<ClienteAPI[]>([]);

    useEffect(() => {
        http.get('/clientes')
            .then(response => {
                setClientes(response.data);
            })
            .catch(erro => console.log("Erro ao carregar clientes:", erro));
    }, []);

    const handleEditar = (index: number) => {
        const cliente = clientes[index];
        console.log("Cliente indo para edição:", cliente);
        navigate('/editar-cliente', { state: { clienteId: cliente.id, clienteObj: cliente } });
    };

    const handleExcluir = (id: number, nome: string) => {
        if (window.confirm(`Tem certeza que deseja excluir ${nome}?`)) {
            http.delete(`/cliente/${id}`)
                .then(() => {
                    setClientes(clientes.filter(c => c.id !== id));
                    alert("Cliente excluído!");
                })
                .catch(erro => alert("Erro ao excluir. Verifique se ele tem hospedagens ativas."));
        }
    };

    const getTextoDocumento = (doc: any) => {
        if (!doc) return 'Sem documento';
        return `${doc.tipo}: ${doc.numero}`;
    };

    return (
        <div className="container">
            <div className="card-header">
                <h2>Listagem de Hóspedes</h2>
                <button className="btn-primary" onClick={() => navigate('/cadastro-cliente')}>
                    + Novo Cliente
                </button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Nome Social</th>
                            <th>Documento</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientes.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="empty-state">
                                    Nenhum cliente encontrado ou carregando...
                                </td>
                            </tr>
                        ) : (
                            clientes.map((cliente, index) => (
                                <tr key={cliente.id}>
                                    <td>{cliente.nome}</td>
                                    <td>{cliente.nomeSocial}</td>
                                    <td>
                                        {cliente.documentos.length > 0 
                                            ? getTextoDocumento(cliente.documentos[0])
                                            : 'Sem documento'}
                                    </td>
                                    <td>
                                        <button className="btn-edit" onClick={() => handleEditar(index)}>
                                            Editar
                                        </button>
                                        <button className="btn-danger" onClick={() => handleExcluir(cliente.id, cliente.nome)}>
                                            Excluir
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