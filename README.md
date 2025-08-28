# Sistema Escolar

Sistema completo de gestão escolar desenvolvido com React (frontend), Node.js (backend) e PostgreSQL (banco de dados).

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas
- **express-validator** - Validação de dados

### Frontend
- **React** - Biblioteca JavaScript
- **React Router** - Roteamento
- **Tailwind CSS** - Framework CSS
- **Axios** - Cliente HTTP
- **React Hook Form** - Gerenciamento de formulários
- **Lucide React** - Ícones

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- PostgreSQL (versão 12 ou superior)
- npm ou yarn

## 🛠️ Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd sistema-escolar
```

### 2. Instale as dependências
```bash
npm run install-all
```

### 3. Configure o banco de dados

1. Crie um banco de dados PostgreSQL:
```sql
CREATE DATABASE sistema_escolar;
```

2. Execute o schema do banco:
```bash
psql -d sistema_escolar -f backend/database/schema.sql
```

3. Insira os dados de teste (usuários, turmas, etc.):
```bash
psql -d sistema_escolar -f backend/database/seed.sql
```

### 4. Configure as variáveis de ambiente

1. Copie o arquivo de exemplo:
```bash
cp backend/env.example backend/.env
```

2. Edite o arquivo `.env` com suas configurações:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sistema_escolar
DB_USER=postgres
DB_PASSWORD=sua_senha
JWT_SECRET=sua_chave_secreta_jwt
JWT_EXPIRES_IN=24h
PORT=5000
NODE_ENV=development
```

### 5. Inicie o desenvolvimento
```bash
npm run dev
```

O sistema estará disponível em:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 🔐 Credenciais de Acesso

### Usuários de Teste

Após executar o seed do banco de dados, você pode usar os seguintes usuários para testar o sistema:

#### 👨‍💼 **Administrador**
- **Email:** `admin@escola.com`
- **Senha:** `123456`
- **Permissões:** Acesso total ao sistema

#### 👨‍🏫 **Professor**
- **Email:** `joao.silva@escola.com`
- **Senha:** `123456`
- **Permissões:** Gerenciamento de turmas, provas e notas

#### 👨‍🎓 **Aluno**
- **Email:** `pedro.oliveira@escola.com`
- **Senha:** `123456`
- **Permissões:** Visualização de notas, tarefas e biblioteca

#### 🏫 **Gestor/Escola**
- **Email:** `carlos.ferreira@escola.com`
- **Senha:** `123456`
- **Permissões:** Gestão escolar e relatórios

### 📝 Notas Importantes
- Todos os usuários usam a mesma senha: `123456`
- Os dados são inseridos automaticamente ao executar o seed
- Para produção, altere as senhas dos usuários padrão

## 👥 Tipos de Usuários

### Admin
- Gerenciamento completo de usuários
- Acesso a todas as funcionalidades
- Estatísticas do sistema

### Professor
- Gerenciamento de turmas e matérias
- Criação de provas e questões
- Controle de notas e presenças
- Geração de relatórios

### Aluno
- Visualização de turmas matriculadas
- Acesso a notas e tarefas
- Biblioteca digital
- Agenda escolar

### Gestor
- Gestão escolar
- Controle de eventos
- Biblioteca digital
- Relatórios institucionais

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais
- `users` - Usuários do sistema
- `turmas` - Turmas escolares
- `materias` - Matérias/disciplinas
- `provas` - Avaliações
- `questoes` - Questões das provas
- `notas` - Notas dos alunos
- `presencas` - Controle de presença
- `tarefas` - Tarefas escolares
- `eventos` - Eventos da escola
- `livros` - Biblioteca digital
- `emprestimos` - Empréstimos de livros

## 🔧 Funcionalidades Principais

### Para Professores
- ✅ Gerador de provas (PDF/Word)
- ✅ Diário de classe (presenças, notas)
- ✅ Banco de questões (CRUD e compartilhamento)
- ✅ Controle de turmas e matérias

### Para Alunos
- ✅ Agenda escolar inteligente
- ✅ Plataforma de revisão (quizzes)
- ✅ Sistema de monitorias
- ✅ Gerenciador de notas (média, recuperação)
- ✅ Simulador de provas

### Para Gestores
- ✅ Comunicação escola-família
- ✅ Controle de frequência por QR Code
- ✅ Biblioteca digital (livros, empréstimos)
- ✅ Gestão de eventos
- ✅ Financeiro escolar

## 📁 Estrutura do Projeto

```
sistema-escolar/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
└── package.json
```

## 🚀 Deploy

### Backend (Heroku/Railway)
1. Configure as variáveis de ambiente
2. Conecte ao PostgreSQL
3. Execute as migrações

### Frontend (Vercel/Netlify)
1. Configure a URL da API
2. Build da aplicação
3. Deploy automático

## 📝 Licença

Este projeto está sob a licença MIT.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através dos issues do repositório.
