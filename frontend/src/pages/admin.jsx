import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import '../styles/admin.scss'

export default function Admin() {
    const [lista, setLista] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    async function buscarDados() {
        const token = localStorage.getItem('token');

        if (!token) {
            navigate('/');
            return;
        }

        try {
            const url = 'http://localhost:5000/admin/estatisticas';
            
            const resp = await axios.get(url, {
                headers: {
                    'x-access-token': token
                }
            });

            setLista(resp.data.lista_usuarios);
            setTotal(resp.data.total_cadastrados);

        } catch (err) {
            alert(err.response?.data?.erro || 'Acesso negado.');
            navigate('/');
        }
    }

    function sair() {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/');
    }
    useEffect(() => {
        buscarDados();
    }, []);

    return (
        <div className="pagina-admin">
            <header>
                <h1>Painel Administrativo</h1>
                <button onClick={sair}>Sair</button>
            </header>

            <main>
                <div className="card-total">
                    <h2>Total de Usuários</h2>
                    <div className="numero">{total}</div>
                </div>

                <div className="tabela-container">
                    <h2>Lista de Cadastrados</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Função (Role)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {lista.map(item => (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td>{item.nome}</td>
                                    <td>{item.email}</td>
                                    <td>
                                        <span className={`badge ${item.role}`}>
                                            {item.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}