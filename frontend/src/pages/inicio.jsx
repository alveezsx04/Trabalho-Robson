import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/inicio.scss';

export default function Inicio() {
    const [nome, setNome] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/');
        }
        const nomeUsuario = localStorage.getItem('nome');
        setNome(nomeUsuario || 'Torcedor');
    }, []);

    function sair() {
        localStorage.clear();
        navigate('/');
    }

    return (
        <div className="pagina-inicio">
            <header>
                <div className="logo">
                    <img src="https://upload.wikimedia.org/wikipedia/pt/b/b4/Corinthians_simbolo.png" alt="Escudo Corinthians" />
                    <h1>S.C. Corinthians Paulista</h1>
                </div>
                <div className="usuario-info">
                    <span>Olá, {nome}!</span>
                    <button onClick={sair}>Sair</button>
                </div>
            </header>

            <section className="hero">
                <div className="texto-hero">
                    <h2>Aqui é Corinthians!</h2>
                    <p>Bem-vindo à área exclusiva do Bando de Loucos.</p>
                </div>
            </section>

            <main className="conteudo">
                <div className="card">
                    <h3>Próximo Jogo</h3>
                    <p className="destaque">Corinthians vs Palmeiras</p>
                    <p>Domingo - 16:00</p>
                    <p>Neo Química Arena</p>
                </div>

                <div className="card">
                    <h3>Notícias do Timão</h3>
                    <p>Confira a escalação para o clássico e as novidades do treino de hoje.</p>
                    <button className="btn-ler">Ler Mais</button>
                </div>

                <div className="card">
                    <h3>Seja Sócio</h3>
                    <p>Apoie o Coringão e tenha vantagens exclusivas na compra de ingressos.</p>
                    <button className="btn-ler">Ver Planos</button>
                </div>
            </main>

            <footer>
                <p>Vai Corinthians! © 2025</p>
            </footer>
        </div>
    );
}