import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import http from '../http'; 
import { TipoDocumento } from '../ts/enumeracoes/TipoDocumento';

export default function EditarCliente() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const { clienteObj } = location.state as { clienteObj: any } || {};

    const [nome, setNome] = useState('');
    const [nomeSocial, setNomeSocial] = useState('');
    const [dataNasc, setDataNasc] = useState('');
    
    const [rua, setRua] = useState('');
    const [bairro, setBairro] = useState('');
    const [cidade, setCidade] = useState('');
    const [estado, setEstado] = useState('');
    const [cep, setCep] = useState('');

    const [ddd, setDdd] = useState('');
    const [numeroTel, setNumeroTel] = useState('');

    const [numDocumento, setNumDocumento] = useState('');
    const [tipoDocumento, setTipoDocumento] = useState(TipoDocumento.CPF);

    const [dependentesExistentes, setDependentesExistentes] = useState<any[]>([]);

    const [novosDependentes, setNovosDependentes] = useState<any[]>([]);
    const [depNome, setDepNome] = useState('');
    const [depNomeSocial, setDepNomeSocial] = useState('');
    const [depNasc, setDepNasc] = useState('');

    useEffect(() => {
        if (!clienteObj.id) {
            navigate('/clientes');
            return;
        }

        console.log("Dados recebidos na edição:", clienteObj); 
        console.log("Dependentes recebidos:", clienteObj.dependentes);

        setNome(clienteObj.nome || '');
        setNomeSocial(clienteObj.nomeSocial || '');
        
        const dataFormatada = clienteObj.dataNascimento 
            ? new Date(clienteObj.dataNascimento).toISOString().split('T')[0] 
            : '';
        setDataNasc(dataFormatada);

        const end = clienteObj.endereco;
        if (end) {
            setRua(end.rua || '');
            setBairro(end.bairro || '');
            setCidade(end.cidade || '');
            setEstado(end.estado || '');
            setCep(end.codigoPostal || '');
        }

        if (clienteObj.telefones && clienteObj.telefones.length > 0) {
            setDdd(clienteObj.telefones[0].ddd);
            setNumeroTel(clienteObj.telefones[0].numero);
        }

        if (clienteObj.documentos && clienteObj.documentos.length > 0) {
            setNumDocumento(clienteObj.documentos[0].numero);
            setTipoDocumento(clienteObj.documentos[0].tipo);
        }

        if (clienteObj.dependentes && Array.isArray(clienteObj.dependentes)) {
                console.log("Setando dependentes:", clienteObj.dependentes);
                setDependentesExistentes(clienteObj.dependentes);
            } else {
                console.log("Nenhum dependente encontrado no objeto.");
            }

    }, [clienteObj, navigate]);


    const handleAddNovoDependente = () => {
        if (!depNome || !depNasc) return;
        setNovosDependentes([...novosDependentes, { 
            nome: depNome, 
            nomeSocial: depNomeSocial, 
            dataNascimento: depNasc 
        }]);
        setDepNome(''); setDepNomeSocial(''); setDepNasc('');
    };

    const handleRemoveNovoDependente = (index: number) => {
        const lista = [...novosDependentes];
        lista.splice(index, 1);
        setNovosDependentes(lista);
    }

    const handleExcluirDependenteExistente = async (id: number) => {
        if (window.confirm("Tem certeza que deseja excluir este dependente do banco?")) {
            try {
                await http.delete(`/cliente/${id}`);
                setDependentesExistentes(dependentesExistentes.filter(d => d.id !== id));
            } catch (e) {
                alert("Erro ao excluir.");
            }
        }
    };

    const handleEditarDependenteExistente = (dep: any) => {
        navigate('/editar-cliente', { state: { clienteObj: dep } });
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const payload = {
            nome,
            nomeSocial,
            dataNascimento: new Date(dataNasc).toISOString(),
            endereco: {
                rua, bairro, cidade, estado, codigoPostal: cep, pais: 'Brasil'
            },
            telefones: [
                { ddd, numero: numeroTel }
            ],
            dependentes: novosDependentes.map(d => ({
                nome: d.nome,
                nomeSocial: d.nomeSocial,
                dataNascimento: new Date(d.dataNascimento).toISOString()
            }))
        };

        try {
            await http.put(`/cliente/${clienteObj.id}`, payload);
            alert("Alterações salvas com sucesso!");
            
            if (clienteObj.titularId) {
                navigate(-1);
            } else {
                navigate('/clientes');
            }
        } catch (error) {
            console.error(error);
            alert("Erro ao atualizar.");
        }
    };

    if (!clienteObj) return null;

    return (
        <div className="card">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h2>✏️ Editando: {clienteObj.nome}</h2>
                {clienteObj.titularId && <span style={{background: '#ffc107', padding: '5px 10px', borderRadius: '4px'}}>Modo: Dependente</span>}
            </div>
            
            <form onSubmit={handleSubmit}>
                {/* DADOS PESSOAIS */}
                <h3>Dados Pessoais</h3>
                <div className="input-group">
                    <label htmlFor="nome">Nome Completo</label>
                    <input id="nome" type="text" value={nome} onChange={e => setNome(e.target.value)} required />
                </div>
                <div className="input-group">
                    <label htmlFor="nomeSocial">Nome Social</label>
                    <input id="nomeSocial" type="text" value={nomeSocial} onChange={e => setNomeSocial(e.target.value)} required />
                </div>
                <div className="input-group">
                    <label htmlFor="dataNasc">Data de Nascimento</label>
                    <input id="dataNasc" type="date" value={dataNasc} onChange={e => setDataNasc(e.target.value)} required />
                </div>

                <hr style={{margin: '20px 0', border: '0', borderTop: '1px solid #eee'}}/>

                <h3>Documento (Informativo)</h3>
                <div style={{display: 'flex', gap: '10px'}}>
                    <div className="input-group" style={{width: '150px'}}>
                        <select id="tipoDoc" value={tipoDocumento} disabled>
                            <option value={TipoDocumento.CPF}>CPF</option>
                            <option value={TipoDocumento.RG}>RG</option>
                            <option value={TipoDocumento.Passaporte}>Passaporte</option>
                        </select>
                    </div>
                    <div className="input-group" style={{flex: 1}}>
                        <input id="numDoc" type="text" value={numDocumento} disabled />
                    </div>
                </div>

                <hr style={{margin: '20px 0', border: '0', borderTop: '1px solid #eee'}}/>

                <h3>Endereço</h3>
                <div style={{display: 'flex', gap: '10px'}}>
                    <div className="input-group" style={{flex: 1}}>
                        <label htmlFor="rua">Rua</label>
                        <input id="rua" type="text" value={rua} onChange={e => setRua(e.target.value)} required />
                    </div>
                    <div className="input-group" style={{width: '150px'}}>
                        <label htmlFor="bairro">Bairro</label>
                        <input id="bairro" type="text" value={bairro} onChange={e => setBairro(e.target.value)} required />
                    </div>
                </div>
                <div style={{display: 'flex', gap: '10px'}}>
                    <div className="input-group" style={{flex: 1}}>
                        <label htmlFor="cidade">Cidade</label>
                        <input id="cidade" type="text" value={cidade} onChange={e => setCidade(e.target.value)} required />
                    </div>
                    <div className="input-group" style={{width: '80px'}}>
                        <label htmlFor="estado">UF</label>
                        <input id="estado" type="text" value={estado} onChange={e => setEstado(e.target.value)} required maxLength={2}/>
                    </div>
                    <div className="input-group" style={{width: '120px'}}>
                        <label htmlFor="cep">CEP</label>
                        <input id="cep" type="text" value={cep} onChange={e => setCep(e.target.value)} required />
                    </div>
                </div>

                <h3>Telefone</h3>
                <div style={{display: 'flex', gap: '10px'}}>
                    <div className="input-group" style={{width: '80px'}}>
                        <label htmlFor="ddd">DDD</label>
                        <input id="ddd" type="text" value={ddd} onChange={e => setDdd(e.target.value)} required maxLength={3}/>
                    </div>
                    <div className="input-group" style={{flex: 1}}>
                        <label htmlFor="numeroTel">Número</label>
                        <input id="numeroTel" type="text" value={numeroTel} onChange={e => setNumeroTel(e.target.value)} required />
                    </div>
                </div>

                <hr style={{margin: '30px 0', border: '0', borderTop: '2px dashed #ccc'}}/>

                
                {dependentesExistentes.length > 0 && (
                    <div style={{marginBottom: '30px'}}>
                        <h3 style={{color: '#005f73'}}>Dependentes Cadastrados</h3>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Nome</th>
                                        <th>Nascimento</th>
                                        <th>Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dependentesExistentes.map(dep => (
                                        <tr key={dep.id}>
                                            <td>{dep.nome}</td>
                                            <td>{new Date(dep.dataNascimento).toLocaleDateString()}</td>
                                            <td>
                                                <button type="button" className="btn-edit" onClick={() => handleEditarDependenteExistente(dep)}>
                                                    Editar
                                                </button>
                                                <button type="button" className="btn-danger" onClick={() => handleExcluirDependenteExistente(dep.id)}>
                                                    Excluir
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {!clienteObj.titularId && (
                    <div style={{ backgroundColor: '#fff5f5', padding: '15px', borderRadius: '8px', border: '1px solid #ffc9c9' }}>
                        <h3 style={{color: '#d90429', marginTop: 0}}>➕ Adicionar Novo Dependente</h3>
                        <div className="input-group">
                            <label htmlFor="depNome">Nome</label>
                            <input id="depNome" type="text" value={depNome} onChange={e => setDepNome(e.target.value)} />
                        </div>
                        <div style={{display: 'flex', gap: '10px'}}>
                            <div className="input-group" style={{flex: 1}}>
                                <label htmlFor="depNomeSocial">Nome Social</label>
                                <input id="depNomeSocial" type="text" value={depNomeSocial} onChange={e => setDepNomeSocial(e.target.value)} />
                            </div>
                            <div className="input-group" style={{flex: 1}}>
                                <label htmlFor="depNasc">Nascimento</label>
                                <input id="depNasc" type="date" value={depNasc} onChange={e => setDepNasc(e.target.value)} />
                            </div>
                        </div>
                        <button type="button" className="btn-primary" onClick={handleAddNovoDependente} style={{backgroundColor: '#ef233c'}}>
                            Incluir na lista de salvamento
                        </button>

                        {novosDependentes.length > 0 && (
                            <ul>
                                {novosDependentes.map((d, i) => (
                                    <li key={i}>
                                        {d.nome} (Novo) 
                                        <button type="button" onClick={() => handleRemoveNovoDependente(i)} style={{marginLeft: '10px', color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>X</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                <hr style={{margin: '30px 0', border: '0', borderTop: '2px solid #333'}}/>

                <button type="submit" className="btn-primary" style={{width: '100%', padding: '15px', fontSize: '1.2em'}}>
                    💾 SALVAR ALTERAÇÕES
                </button>
            </form>
        </div>
    );
}