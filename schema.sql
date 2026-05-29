-- Criar banco de dados
CREATE DATABASE tarefas_db;

-- Conectar ao banco
\c tarefas_db;

-- Criar tabela de tarefas
CREATE TABLE IF NOT EXISTS tarefas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    concluida BOOLEAN DEFAULT false,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir dados iniciais
INSERT INTO tarefas (titulo, descricao, concluida) VALUES
    ('Estudar Express', 'Revisar conceitos de rotas e middlewares', false),
    ('Fazer exercícios', 'Praticar exercícios da apostila', true),
    ('Revisar middlewares', 'Estudar uso de middlewares globais e de rota', false);
