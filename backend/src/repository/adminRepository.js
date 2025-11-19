import { conection } from './conection.js';

export async function ListarUsuarios() {
    const comando = `select id, nome, email, role
    from cadastro`;

    const [registros] = await conection.query(comando);
    return registros;
}

export async function ContarUsuarios () {
    const comando = `select count(*) as  total
    from cadastro`;
    
    const [registros] = await conection.query(comando);
    return registros[0].total;
}