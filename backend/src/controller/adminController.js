import { Router } from 'express';
import { ListarUsuarios, ContarUsuarios } from '../repository/adminRepository.js';
import { getAuthentication } from '../utils/jwt.js';

const endpoints = Router();


const soAdmin = (usuario) => usuario.role === 'admin';

const autenticador = getAuthentication(soAdmin); 

endpoints.get('/admin/estatisticas', autenticador, async (req, resp) => {
    console.log("==============");
    console.log("REQUISICAO /ADMIN/ESTATISTICAS RECEBIDA");

    try {
        const lista = await ListarUsuarios();
        const total = await ContarUsuarios();

        resp.send({
            total_cadastrados: total,
            lista_usuarios: lista
        });

    } catch (err) {
        console.log(err);
        resp.status(500).send({ erro: "Erro ao buscar dados do admin." });
    }
});

export default endpoints;