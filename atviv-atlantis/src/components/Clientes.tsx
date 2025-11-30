import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Armazem from '../ts/dominio/armazem';
import Cliente from '../ts/modelos/cliente';
import { TipoDocumento } from '../ts/enumeracoes/TipoDocumento';

export default function Clientes() {
    const navigate = useNavigate();
    const [clientes, setClientes] = useState<Cliente[]>([]);

    useEffect(() => {
        const dadosArmazem = Armazem.InstanciaUnica.Clientes;
        setClientes([...dadosArmazem]); 
    }, []);

    const handleExcluir = (clienteParaExcluir: Cliente) => {
        if (window.confirm(`Tem certeza que deseja excluir ${clienteParaExcluir.Nome}?`)) {
            const index = Armazem.InstanciaUnica.Clientes.indexOf(clienteParaExcluir);
            if (index > -1) {
                Armazem.InstanciaUnica.Clientes.splice(index, 1);
            }
            
            setClientes([...Armazem.InstanciaUnica.Clientes]);
        }
    };

    const handleEditar = (index: number) => {
        navigate('/editar-cliente', { state: { indice: index } });
    };

    const getTextoDocumento = (doc: any) => {
        if (doc.Tipo === TipoDocumento.CPF) return `CPF: ${doc.Numero}`;
        if (doc.Tipo === TipoDocumento.RG) return `RG: ${doc.Numero}`;
        if (doc.Tipo === TipoDocumento.Passaporte) return `Passaporte: ${doc.Numero}`;
        return `Doc: ${doc.Numero}`;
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
                                    Nenhum cliente cadastrado.
                                </td>
                            </tr>
                        ) : (
                            clientes.map((cliente, index) => (
                                <tr key={index}>
                                    <td>{cliente.Nome}</td>
                                    <td>{cliente.NomeSocial}</td>
                                    <td>
                                        {cliente.Documentos.length > 0 
                                            ? getTextoDocumento(cliente.Documentos[0])
                                            : 'Sem documento'}
                                    </td>
                                    <td>
                                        <button className="btn-edit" onClick={() => handleEditar(index)}>
                                            Editar
                                        </button>
                                        <button 
                                            className="btn-danger" 
                                            onClick={() => handleExcluir(cliente)}
                                        >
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