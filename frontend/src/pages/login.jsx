import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import '../styles/login.scss'

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    
    const navigate = useNavigate();

    async function entrar() {
        try {
            const url = 'http://localhost:5000/login';
            
            const resp = await axios.post(url, {
                email: email,
                senha: senha
            });

            localStorage.setItem('token', resp.data.token);
            localStorage.setItem('role', resp.data.role);
            localStorage.setItem('nome', resp.data.nome);
            if (resp.data.role === 'admin') {
                navigate('/admin'); 
            } else {
                navigate('/inicio');
            }

        } catch (err) {
            alert(err.response?.data?.erro || 'Ocorreu um erro desconhecido.');
        }
    }

    return (
        <div className="pagina-login">
            <div className="card-login">
                <h1>Entrar</h1>
                
                <div className="form-item">
                    <label>E-mail:</label>
                    <input 
                        type="text" 
                        value={email} 
                        onChange={e => setEmail(e.target.value)} 
                    />
                </div>

                <div className="form-item">
                    <label>Senha:</label>
                    <input 
                        type="password" 
                        value={senha} 
                        onChange={e => setSenha(e.target.value)} 
                    />
                </div>

                <button onClick={entrar}>Acessar</button>

                <div className="links">
                    <Link to="/cadastro">Não tenho conta (Cadastrar)</Link>
                </div>
            </div>
        </div>
    );
}