import { conection } from './conection.js'

export async function CriarConta(novoLogin) {
    const comando = `insert into cadastro (nome, email, senha, role)
    values (?, ?, MD5(?), ?)`

    let [info] = await conection.query(comando, [
        novoLogin.nome,
        novoLogin.email,
        novoLogin.senha,
        novoLogin.role
    ]);

    return info.insertId;
}

export async function VerificarEmailExistente(email) {
    const comando = `select email from cadastro where email = ?`;

    const [registros] = await conection.query(comando, [email]);

    return registros.length > 0;
}

export async function VerificarCredenciais(email, senha) {

    const comando = `select id, nome, email, role
    from cadastro
    where email = ?
    and senha = MD5(?)`;

    const [registros] = await conection.query(comando, [email, senha]);

    return registros[0];
}

