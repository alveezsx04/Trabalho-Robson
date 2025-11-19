create database trabalho;
use trabalho;

create table cadastro (
	id int primary key auto_increment,
	nome varchar(200),
    email varchar(200),
    senha varchar(200),
    role varchar(200)
);

select * from cadastro;

UPDATE cadastro 
SET role = 'admin' 
WHERE email = 'admin@teste.com';

UPDATE cadastro 
SET role = 'admin' 
WHERE id = 2;

