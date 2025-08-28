-- Criação do banco de dados (execute separadamente)
-- CREATE DATABASE sistema_escolar;

-- Tabela de usuários
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('admin', 'professor', 'aluno', 'gestor')),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT true
);

-- Tabela de turmas
CREATE TABLE turmas (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    ano INTEGER NOT NULL,
    professor_id INTEGER REFERENCES users(id),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de relacionamento alunos-turmas
CREATE TABLE alunos_turmas (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER REFERENCES users(id),
    turma_id INTEGER REFERENCES turmas(id),
    data_matricula TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(aluno_id, turma_id)
);

-- Tabela de matérias
CREATE TABLE materias (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    professor_id INTEGER REFERENCES users(id),
    turma_id INTEGER REFERENCES turmas(id),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de provas
CREATE TABLE provas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    turma_id INTEGER REFERENCES turmas(id),
    materia_id INTEGER REFERENCES materias(id),
    data_prova DATE NOT NULL,
    duracao_minutos INTEGER DEFAULT 60,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de questões
CREATE TABLE questoes (
    id SERIAL PRIMARY KEY,
    prova_id INTEGER REFERENCES provas(id) ON DELETE CASCADE,
    enunciado TEXT NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('multipla_escolha', 'verdadeiro_falso', 'dissertativa')),
    gabarito TEXT,
    opcoes JSONB,
    pontos INTEGER DEFAULT 1,
    ordem INTEGER DEFAULT 0
);

-- Tabela de notas
CREATE TABLE notas (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER REFERENCES users(id),
    prova_id INTEGER REFERENCES provas(id),
    nota DECIMAL(5,2) NOT NULL,
    data_avaliacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comentario TEXT
);

-- Tabela de presenças
CREATE TABLE presencas (
    id SERIAL PRIMARY KEY,
    aluno_id INTEGER REFERENCES users(id),
    turma_id INTEGER REFERENCES turmas(id),
    materia_id INTEGER REFERENCES materias(id),
    data_aula DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('presente', 'ausente', 'justificado')),
    observacao TEXT
);

-- Tabela de tarefas
CREATE TABLE tarefas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    materia_id INTEGER REFERENCES materias(id),
    turma_id INTEGER REFERENCES turmas(id),
    data_entrega DATE NOT NULL,
    pontos INTEGER DEFAULT 10,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de entrega de tarefas
CREATE TABLE entregas_tarefas (
    id SERIAL PRIMARY KEY,
    tarefa_id INTEGER REFERENCES tarefas(id),
    aluno_id INTEGER REFERENCES users(id),
    arquivo_url VARCHAR(500),
    nota DECIMAL(5,2),
    data_entrega TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comentario TEXT
);

-- Tabela de eventos
CREATE TABLE eventos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    data_evento DATE NOT NULL,
    hora_inicio TIME,
    hora_fim TIME,
    turma_id INTEGER REFERENCES turmas(id),
    tipo VARCHAR(50) DEFAULT 'geral',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de livros
CREATE TABLE livros (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(255) NOT NULL,
    isbn VARCHAR(20),
    quantidade INTEGER DEFAULT 1,
    disponivel INTEGER DEFAULT 1,
    categoria VARCHAR(100),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de empréstimos
CREATE TABLE emprestimos (
    id SERIAL PRIMARY KEY,
    livro_id INTEGER REFERENCES livros(id),
    aluno_id INTEGER REFERENCES users(id),
    data_emprestimo DATE NOT NULL,
    data_devolucao_prevista DATE NOT NULL,
    data_devolucao_real DATE,
    status VARCHAR(20) DEFAULT 'emprestado' CHECK (status IN ('emprestado', 'devolvido', 'atrasado')),
    observacao TEXT
);

-- Tabela de notificações
CREATE TABLE notificacoes (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES users(id),
    titulo VARCHAR(255) NOT NULL,
    mensagem TEXT NOT NULL,
    tipo VARCHAR(50) DEFAULT 'geral',
    lida BOOLEAN DEFAULT false,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para melhor performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_tipo ON users(tipo);
CREATE INDEX idx_turmas_professor ON turmas(professor_id);
CREATE INDEX idx_alunos_turmas_aluno ON alunos_turmas(aluno_id);
CREATE INDEX idx_alunos_turmas_turma ON alunos_turmas(turma_id);
CREATE INDEX idx_materias_professor ON materias(professor_id);
CREATE INDEX idx_provas_turma ON provas(turma_id);
CREATE INDEX idx_provas_materia ON provas(materia_id);
CREATE INDEX idx_questoes_prova ON questoes(prova_id);
CREATE INDEX idx_notas_aluno ON notas(aluno_id);
CREATE INDEX idx_notas_prova ON notas(prova_id);
CREATE INDEX idx_presencas_aluno ON presencas(aluno_id);
CREATE INDEX idx_presencas_data ON presencas(data_aula);
CREATE INDEX idx_tarefas_materia ON tarefas(materia_id);
CREATE INDEX idx_eventos_data ON eventos(data_evento);
CREATE INDEX idx_emprestimos_aluno ON emprestimos(aluno_id);
CREATE INDEX idx_emprestimos_status ON emprestimos(status);
CREATE INDEX idx_notificacoes_usuario ON notificacoes(usuario_id);
CREATE INDEX idx_notificacoes_lida ON notificacoes(lida);
