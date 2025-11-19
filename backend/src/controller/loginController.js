import { Router } from 'express';
import { generateToken } from '../utils/jwt.js';
import { CriarConta, VerificarEmailExistente, VerificarCredenciais } from '../repository/loginRepository.js';

const endpoints = Router();


endpoints.post('/cadastro', async (req, resp) => {

    try {
        let dados = req.body;
        if (!dados.nome || !dados.email || !dados.senha) {
            return resp.status(400).send({ erro: "Nome, email, e senha são obrigatórios." });
        }
        const emailExiste = await VerificarEmailExistente(dados.email);
        if (emailExiste) {
            return resp.status(400).send({ erro: "Esse email já existe." });
        }
        const idUsuarioCadastrado = await CriarConta({
            nome: dados.nome,
            email: dados.email,
            senha: dados.senha,
            role: 'user'
        });
        resp.status(201).send({ idUsuario: idUsuarioCadastrado });
    } catch (err) {
        console.log(err);
        resp.status(500).send({ erro: "Ocorreu um erro ao processar o cadastro." });
    }
});

endpoints.post('/login', async (req, resp) => {
    try {
        const { email, senha } = req.body;


        const usuario = await VerificarCredenciais(email, senha);

        if (!usuario) {
            return resp.status(401).send({ erro: "Credenciais inválidas" });
        }


        const token = generateToken(usuario);

        resp.send({
            token: token,
            role: usuario.role,
            nome: usuario.nome
        });

    } catch (err) {
        console.log(err);
        resp.status(500).send({ erro: err.message });
    }
});

export default endpoints;