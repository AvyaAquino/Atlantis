import { Link } from 'react-router-dom';

export default function Menu() {
    return (
        <aside className="sidebar">
            <h1>🌊 Atlantis<br/>Water Park</h1>
            <nav>
                <Link to="/">🏠 Início</Link>
                <Link to="/clientes">👥 Clientes</Link>
                <Link to="/acomodacoes">🛏️ Acomodações</Link>
                <Link to="/hospedagens">🔑 Hospedagens</Link>
            </nav>
        </aside>
    );
}