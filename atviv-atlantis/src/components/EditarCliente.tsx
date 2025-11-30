import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Armazem from '../ts/dominio/armazem'; 
import Endereco from '../ts/modelos/endereco';
import Telefone from '../ts/modelos/telefone';
import Documento from '../ts/modelos/documento';
import { TipoDocumento } from '../ts/enumeracoes/TipoDocumento';

export default function EditarCliente() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const { indice } = location.state as { indice: number } || {};

    const clienteReal = Armazem.InstanciaUnica.Clientes[indice];

    useEffect(() => {
        if (indice === undefined || !clienteReal) {
            navigate('/clientes');
        }
    }, [indice, clienteReal, navigate]);

    if (!clienteReal) return null;


    const [nome, setNome] = useState(clienteReal.Nome);
    const [nomeSocial, setNomeSocial] = useState(clienteReal.NomeSocial);
    
    const dataFormatada = clienteReal.DataNascimento 
        ? new Date(clienteReal.DataNascimento).toISOString().split('T')[0] 
        : '';
    const [dataNasc, setDataNasc] = useState(dataFormatada);

    const docExistente = clienteReal.Documentos.length > 0 ? clienteReal.Documentos[0] : null;
    const [numDocumento, setNumDocumento] = useState(docExistente?.Numero || '');
    const [tipoDocumento, setTipoDocumento] = useState(docExistente?.Tipo || TipoDocumento.CPF);
    
    const end = clienteReal.Endereco;
    const [rua, setRua] = useState(end?.Rua || '');
    const [bairro, setBairro] = useState(end?.Bairro || '');
    const [cidade, setCidade] = useState(end?.Cidade || '');
    const [estado, setEstado] = useState(end?.Estado || '');
    const [cep, setCep] = useState(end?.CodigoPostal || '');

    const tel = (clienteReal.Telefones && clienteReal.Telefones.length > 0) ? clienteReal.Telefones[0] : null;
    const [ddd, setDdd] = useState(tel?.Ddd || '');
    const [numeroTel, setNumeroTel] = useState(tel?.Numero || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (clienteReal) {
            clienteReal.setNome(nome);
            clienteReal.setNomeSocial(nomeSocial);
            clienteReal.setDataNascimento(new Date(dataNasc));

            const novoDocumento = new Documento(numDocumento, tipoDocumento, new Date());
            clienteReal.setDocumentos([novoDocumento]);

            const novoEndereco = new Endereco(rua, bairro, cidade, estado, "Brasil", cep);
            clienteReal.setEndereco(novoEndereco);

            const novoTelefone = new Telefone(ddd, numeroTel);
            clienteReal.setTelefones([novoTelefone]);

            alert("Cliente atualizado com sucesso!");
            navigate('/clientes');
        }
    };

    return (
        <div className="card">
            <h2>✏️ Editar Hóspede</h2>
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
                        <select 
                            id="tipoDoc" 
                            value={tipoDocumento} 
                            onChange={e => setTipoDocumento(e.target.value as any)}
                        >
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

                <button type="submit" className="btn-primary" style={{marginTop: '20px', width: '100%'}}>
                    Salvar Alterações
                </button>
            </form>
        </div>
    );
}