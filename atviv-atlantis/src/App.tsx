import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Home from './components/Home';
import Clientes from './components/Clientes';
import CadastroCliente from './components/CadastroCliente'; 
import EditarCliente from './components/EditarCliente';
import Acomodacoes from './components/Acomodacoes';
import Hospedagens from './components/Hospedagens';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Menu />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/cadastro-cliente" element={<CadastroCliente />} />
            <Route path="/editar-cliente" element={<EditarCliente />} />
            <Route path="/acomodacoes" element={<Acomodacoes />} />
            <Route path="/hospedagens" element={<Hospedagens />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
export default App;