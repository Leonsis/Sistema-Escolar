# 🐘 Instalação e Configuração do PostgreSQL

## 📋 Pré-requisitos

1. **Homebrew** instalado
2. **Node.js** instalado
3. **npm** ou **yarn** instalado

## 🚀 Instalação do PostgreSQL

### 1. Instalar PostgreSQL via Homebrew
```bash
# Instalar PostgreSQL
brew install postgresql@14

# Iniciar o serviço PostgreSQL
brew services start postgresql@14

# Verificar se está rodando
brew services list | grep postgresql
```

### 2. Configurar PostgreSQL
```bash
# Criar usuário postgres (se necessário)
createuser -s postgres

# Verificar se a conexão funciona
psql -U postgres -c "SELECT version();"
```

## 🗄️ Configuração do Banco de Dados

### 1. Criar o banco de dados
```bash
# Conectar ao PostgreSQL
psql -U postgres

# Criar o banco de dados
CREATE DATABASE sistema_escolar;

# Sair do psql
\q
```

### 2. Executar o schema
```bash
# Executar o schema para criar as tabelas
psql -U postgres -d sistema_escolar -f backend/database/schema.sql
```

### 3. Inserir dados de teste
```bash
# Executar o seed para inserir dados de teste
psql -U postgres -d sistema_escolar -f backend/database/seed.sql
```

## ⚙️ Configuração do Backend

### 1. Criar arquivo .env no backend
```bash
cd backend
cp env.example .env
```

### 2. Editar o arquivo .env
```env
# Configurações do Banco de Dados
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sistema_escolar
DB_USER=postgres
DB_PASSWORD=

# Configurações do JWT
JWT_SECRET=sistema_escolar_jwt_secret_key_2024
JWT_EXPIRES_IN=24h

# Configurações do Servidor
PORT=5000
NODE_ENV=development
```

### 3. Instalar dependências do backend
```bash
cd backend
npm install
```

### 4. Iniciar o servidor backend
```bash
cd backend
npm start
```

## 🌐 Configuração do Frontend

### 1. Verificar configuração da API
O arquivo `frontend/src/services/api.js` já está configurado para usar:
- URL: `http://localhost:5000/api`
- Interceptors para JWT
- Tratamento de erros

### 2. Iniciar o frontend
```bash
cd frontend
npm start
```

## 🔐 Usuários de Teste

Após executar o seed, você pode usar:

| Email | Senha | Tipo |
|-------|-------|------|
| `admin@escola.com` | `123456` | Administrador |
| `joao.silva@escola.com` | `123456` | Professor |
| `pedro.oliveira@escola.com` | `123456` | Aluno |
| `carlos.ferreira@escola.com` | `123456` | Gestor |

## 🚀 Testando o Sistema

1. **Backend**: http://localhost:5000
2. **Frontend**: http://localhost:3000
3. **API**: http://localhost:5000/api

### Teste da API
```bash
# Testar se a API está funcionando
curl http://localhost:5000/api/auth/login \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@escola.com","senha":"123456"}'
```

## 🔍 Verificações

### 1. Banco de dados
```bash
# Verificar se as tabelas foram criadas
psql -U postgres -d sistema_escolar -c "\dt"

# Verificar se os usuários foram inseridos
psql -U postgres -d sistema_escolar -c "SELECT nome, email, tipo FROM users;"
```

### 2. Backend
- Servidor rodando na porta 5000
- Conexão com banco de dados estabelecida
- Rotas da API funcionando

### 3. Frontend
- Conectando com a API real
- Login funcionando com dados do banco
- Dados dinâmicos carregando

## 🐛 Solução de Problemas

### Erro de conexão com banco
- Verificar se PostgreSQL está rodando: `brew services list | grep postgresql`
- Verificar credenciais no .env
- Verificar se o banco existe: `psql -U postgres -l`

### Erro de CORS
- Backend já está configurado com CORS
- Verificar se as URLs estão corretas

### Erro de JWT
- Verificar se JWT_SECRET está definido
- Verificar se o token está sendo enviado corretamente

### Comandos úteis
```bash
# Parar PostgreSQL
brew services stop postgresql@14

# Reiniciar PostgreSQL
brew services restart postgresql@14

# Verificar status
brew services list | grep postgresql

# Conectar ao banco
psql -U postgres -d sistema_escolar

# Listar bancos
psql -U postgres -l
```
