-- Script para inserir dados iniciais de teste
-- Execute após criar as tabelas

-- Inserir usuários de teste (senha: 123456)
INSERT INTO users (nome, email, senha_hash, tipo) VALUES
('Administrador', 'admin@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('João Silva', 'joao.silva@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'professor'),
('Maria Santos', 'maria.santos@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'professor'),
('Pedro Oliveira', 'pedro.oliveira@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'aluno'),
('Ana Costa', 'ana.costa@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'aluno'),
('Carlos Ferreira', 'carlos.ferreira@escola.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'gestor');

-- Inserir turmas
INSERT INTO turmas (nome, ano, professor_id) VALUES
('1º Ano A', 2024, 2),
('1º Ano B', 2024, 3),
('2º Ano A', 2024, 2),
('2º Ano B', 2024, 3);

-- Inserir matérias
INSERT INTO materias (nome, professor_id, turma_id) VALUES
('Matemática', 2, 1),
('Português', 3, 1),
('História', 2, 2),
('Geografia', 3, 2),
('Ciências', 2, 3),
('Inglês', 3, 3);

-- Inserir alunos nas turmas
INSERT INTO alunos_turmas (aluno_id, turma_id) VALUES
(4, 1), -- Pedro na 1º Ano A
(5, 1), -- Ana na 1º Ano A
(4, 3), -- Pedro na 2º Ano A
(5, 3); -- Ana na 2º Ano A

-- Inserir provas
INSERT INTO provas (titulo, turma_id, materia_id, data_prova) VALUES
('Prova de Matemática - 1º Bimestre', 1, 1, '2024-03-15'),
('Prova de Português - 1º Bimestre', 1, 2, '2024-03-20'),
('Prova de História - 1º Bimestre', 2, 3, '2024-03-18');

-- Inserir questões
INSERT INTO questoes (prova_id, enunciado, tipo, gabarito, opcoes, pontos, ordem) VALUES
(1, 'Quanto é 2 + 2?', 'multipla_escolha', '4', '["2", "3", "4", "5"]', 1, 1),
(1, 'Quanto é 5 x 5?', 'multipla_escolha', '25', '["20", "25", "30", "35"]', 1, 2),
(2, 'Complete: "O gato ___ no telhado."', 'multipla_escolha', 'está', '["está", "estão", "estava", "estavam"]', 1, 1),
(3, 'Quem descobriu o Brasil?', 'multipla_escolha', 'Pedro Álvares Cabral', '["Cristóvão Colombo", "Pedro Álvares Cabral", "Vasco da Gama", "Fernão de Magalhães"]', 1, 1);

-- Inserir notas
INSERT INTO notas (aluno_id, prova_id, nota) VALUES
(4, 1, 8.5),
(5, 1, 9.0),
(4, 2, 7.5),
(5, 2, 8.0);

-- Inserir presenças
INSERT INTO presencas (aluno_id, turma_id, materia_id, data_aula, status) VALUES
(4, 1, 1, '2024-03-10', 'presente'),
(5, 1, 1, '2024-03-10', 'presente'),
(4, 1, 2, '2024-03-11', 'presente'),
(5, 1, 2, '2024-03-11', 'ausente');

-- Inserir tarefas
INSERT INTO tarefas (titulo, descricao, materia_id, turma_id, data_entrega, pontos) VALUES
('Exercícios de Matemática', 'Resolver os exercícios 1 a 10 da página 45', 1, 1, '2024-03-25', 10),
('Redação', 'Escrever uma redação sobre o tema: "A importância da leitura"', 2, 1, '2024-03-28', 15),
('Pesquisa de História', 'Pesquisar sobre a Independência do Brasil', 3, 2, '2024-03-30', 12);

-- Inserir eventos
INSERT INTO eventos (titulo, descricao, data_evento, turma_id, tipo) VALUES
('Reunião de Pais', 'Reunião para discutir o desempenho dos alunos', '2024-03-30', 1, 'reuniao'),
('Feira de Ciências', 'Apresentação dos projetos de ciências', '2024-04-15', NULL, 'evento_geral'),
('Gincana Escolar', 'Gincana entre as turmas', '2024-04-20', NULL, 'evento_geral');

-- Inserir livros
INSERT INTO livros (titulo, autor, isbn, quantidade, disponivel, categoria) VALUES
('Dom Casmurro', 'Machado de Assis', '978-85-7232-000-0', 5, 5, 'Literatura'),
('O Cortiço', 'Aluísio Azevedo', '978-85-7232-001-0', 3, 3, 'Literatura'),
('Matemática Básica', 'João Silva', '978-85-7232-002-0', 10, 10, 'Didático'),
('História do Brasil', 'Maria Santos', '978-85-7232-003-0', 8, 8, 'Didático'),
('Geografia Geral', 'Carlos Ferreira', '978-85-7232-004-0', 6, 6, 'Didático');

-- Inserir empréstimos
INSERT INTO emprestimos (livro_id, aluno_id, data_emprestimo, data_devolucao_prevista, status) VALUES
(1, 4, '2024-03-01', '2024-03-15', 'emprestado'),
(2, 5, '2024-03-05', '2024-03-20', 'emprestado');

-- Inserir notificações
INSERT INTO notificacoes (usuario_id, titulo, mensagem, tipo) VALUES
(4, 'Nova tarefa disponível', 'Você tem uma nova tarefa de Matemática para entregar até 25/03', 'tarefa'),
(5, 'Prova marcada', 'Prova de Português marcada para 20/03', 'prova'),
(2, 'Reunião de pais', 'Reunião de pais marcada para 30/03', 'evento');

-- Atualizar quantidade de livros disponíveis
UPDATE livros SET disponivel = quantidade - (
  SELECT COUNT(*) FROM emprestimos 
  WHERE emprestimos.livro_id = livros.id 
  AND emprestimos.status = 'emprestado'
);
