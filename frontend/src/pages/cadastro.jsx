import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import '../styles/cadastro.scss'

export default function Cadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    
    const navigate = useNavigate();

    async function salvar() {
        try {
            const url = 'http://localhost:5000/cadastro';
            
            // Envia os dados para o backend
            await axios.post(url, {
                nome: nome,
                email: email,
                senha: senha
            });
            alert('Conta criada com sucesso! Faça login agora.');
            navigate('/');

        } catch (err) {
            alert(err.response?.data?.erro || 'Ocorreu um erro ao cadastrar.');
        }
    }

    return (
        <div className="pagina-cadastro">
            <div className="card-cadastro">
                <h1>Criar Conta</h1>
                
                <div className="form-item">
                    <label>Nome:</label>
                    <input 
                        type="text" 
                        placeholder="Seu nome completo"
                        value={nome} 
                        onChange={e => setNome(e.target.value)} 
                    />
                </div>

                <div className="form-item">
                    <label>E-mail:</label>
                    <input 
                        type="text" 
                        placeholder="seu@email.com"
                        value={email} 
                        onChange={e => setEmail(e.target.value)} 
                    />
                </div>

                <div className="form-item">
                    <label>Senha:</label>
                    <input 
                        type="password" 
                        placeholder="Sua senha secreta"
                        value={senha} 
                        onChange={e => setSenha(e.target.value)} 
                    />
                </div>

                <button onClick={salvar}>Cadastrar</button>

                <div className="links">
                    <Link to="/">Já tenho conta (Voltar)</Link>
                </div>
            </div>
        </div>
    );
}