import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import http from '../http'; 
import { TipoDocumento } from '../ts/enumeracoes/TipoDocumento';

interface DependenteForm {
    nome: string;
    nomeSocial: string;
    dataNascimento: string;
}

export default function CadastroCliente() {
    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [nomeSocial, setNomeSocial] = useState('');
    const [dataNasc, setDataNasc] = useState('');
    const [numDocumento, setNumDocumento] = useState('');
    const [tipoDocumento, setTipoDocumento] = useState(TipoDocumento.CPF);
    
    const [rua, setRua] = useState('');
    const [bairro, setBairro] = useState('');
    const [cidade, setCidade] = useState('');
    const [estado, setEstado] = useState('');
    const [cep, setCep] = useState('');

    const [ddd, setDdd] = useState('');
    const [numeroTel, setNumeroTel] = useState('');

    const [dependentes, setDependentes] = useState<DependenteForm[]>([]);
    
    const [depNome, setDepNome] = useState('');
    const [depNomeSocial, setDepNomeSocial] = useState('');
    const [depNasc, setDepNasc] = useState('');

    const handleAddDependente = () => {
        if (!depNome || !depNasc) {
            alert("Preencha pelo menos Nome e Data de Nascimento do dependente.");
            return;
        }

        setDependentes([...dependentes, { 
            nome: depNome, 
            nomeSocial: depNomeSocial, 
            dataNascimento: depNasc 
        }]);
        
        setDepNome('');
        setDepNomeSocial('');
        setDepNasc('');
    };

    const handleRemoveDependente = (index: number) => {
        const novaLista = [...dependentes];
        novaLista.splice(index, 1);
        setDependentes(novaLista);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (depNome !== '' || depNasc !== '') {
            if (!window.confirm("Você preencheu dados de um dependente mas não clicou em '+ Incluir'. Deseja salvar SEM esse dependente?")) {
                return; 
            }
        }

        const payload = {
            nome: nome,
            nomeSocial: nomeSocial,
            dataNascimento: new Date(dataNasc).toISOString(),
            
            endereco: {
                rua, bairro, cidade, estado, codigoPostal: cep, pais: 'Brasil'
            },
            telefones: [
                { ddd, numero: numeroTel }
            ],
            documentos: [
                { numero: numDocumento, tipo: tipoDocumento, dataExpedicao: new Date().toISOString() }
            ],
            
            dependentes: dependentes.map(dep => ({
                nome: dep.nome,
                nomeSocial: dep.nomeSocial,
                dataNascimento: new Date(dep.dataNascimento).toISOString()
            }))
        };

        try {
            await http.post('/cliente', payload);
            alert(`Cliente e ${dependentes.length} dependentes salvos com sucesso!`);
            navigate('/clientes');
        } catch (error) {
            console.error(error);
            alert("Erro ao cadastrar. Verifique o console.");
        }
    };

    return (
        <div className="card">
            <h2>📝 Novo Hóspede (Titular)</h2>
            <form onSubmit={handleSubmit}>
                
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

                <h3>Documento</h3>
                <div style={{display: 'flex', gap: '10px'}}>
                    <div className="input-group" style={{width: '150px'}}>
                        <label htmlFor="tipoDoc">Tipo</label>
                        <select id="tipoDoc" value={tipoDocumento} onChange={e => setTipoDocumento(e.target.value as any)}>
                            <option value={TipoDocumento.CPF}>CPF</option>
                            <option value={TipoDocumento.RG}>RG</option>
                            <option value={TipoDocumento.Passaporte}>Passaporte</option>
                        </select>
                    </div>
                    <div className="input-group" style={{flex: 1}}>
                        <label htmlFor="numDoc">Número</label>
                        <input id="numDoc" type="text" value={numDocumento} onChange={e => setNumDocumento(e.target.value)} required />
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

                <hr style={{margin: '20px 0', border: '0', borderTop: '1px solid #eee'}}/>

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

                {/* Seção Visual de Dependentes (Não salva no banco neste momento, apenas visual) */}
                <h3 style={{color: '#d90429'}}>👨‍👩‍👧‍👦 Dependentes</h3>
                <p style={{fontSize: '0.9em', color: '#666'}}>Adicione dependentes à lista (apenas visualização no protótipo integrado).</p>
                
                <div style={{ backgroundColor: '#fff5f5', padding: '15px', borderRadius: '8px', border: '1px solid #ffc9c9' }}>
                    <div className="input-group">
                        <label htmlFor="depNome">Nome do Dependente</label>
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
                    <button type="button" className="btn-primary" onClick={handleAddDependente} style={{backgroundColor: '#ef233c'}}>
                        + Incluir Dependente na Lista
                    </button>
                </div>

                {dependentes.length > 0 && (
                    <div style={{marginTop: '15px'}}>
                        <h4>Lista de Dependentes:</h4>
                        <ul style={{listStyle: 'none', padding: 0}}>
                            {dependentes.map((dep, index) => (
                                <li key={index} style={{background: '#f8f9fa', padding: '10px', marginBottom: '5px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <span>👤 <strong>{dep.nome}</strong> ({new Date(dep.dataNascimento).toLocaleDateString()})</span>
                                    <button type="button" onClick={() => handleRemoveDependente(index)} style={{background: 'transparent', color: 'red', border: '1px solid red', padding: '5px 10px'}}>
                                        Remover
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <hr style={{margin: '30px 0', border: '0', borderTop: '2px solid #333'}}/>

                <button type="submit" className="btn-primary" style={{width: '100%', fontSize: '1.2em', padding: '15px'}}>
                    💾 SALVAR CADASTRO NO BANCO
                </button>
            </form>
        </div>
    );
}