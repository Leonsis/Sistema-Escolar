#!/bin/bash

echo "🚀 Configurando Sistema Escolar Completo..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Verificando dependências...${NC}"

# Verificar se Homebrew está instalado
if ! command -v brew &> /dev/null; then
    echo -e "${RED}❌ Homebrew não está instalado. Instale primeiro: https://brew.sh${NC}"
    exit 1
fi

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não está instalado. Instale primeiro: https://nodejs.org${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dependências verificadas${NC}"

# Instalar PostgreSQL se não estiver instalado
echo -e "${BLUE}🐘 Verificando PostgreSQL...${NC}"
if ! command -v psql &> /dev/null; then
    echo -e "${YELLOW}📦 Instalando PostgreSQL...${NC}"
    brew install postgresql@14
    brew services start postgresql@14
    sleep 5
else
    echo -e "${GREEN}✅ PostgreSQL já está instalado${NC}"
fi

# Verificar se PostgreSQL está rodando
if ! pg_isready -U postgres > /dev/null 2>&1; then
    echo -e "${YELLOW}🔄 Iniciando PostgreSQL...${NC}"
    brew services start postgresql@14
    sleep 5
fi

echo -e "${GREEN}✅ PostgreSQL está rodando${NC}"

# Criar usuário postgres se não existir
echo -e "${BLUE}👤 Configurando usuário postgres...${NC}"
createuser -s postgres 2>/dev/null || echo "Usuário postgres já existe"

# Criar banco de dados se não existir
echo -e "${BLUE}🗄️ Criando banco de dados...${NC}"
psql -U postgres -c "CREATE DATABASE sistema_escolar;" 2>/dev/null || echo "Banco já existe"

# Executar schema
echo -e "${BLUE}📊 Executando schema...${NC}"
psql -U postgres -d sistema_escolar -f backend/database/schema.sql

# Executar seed
echo -e "${BLUE}🌱 Inserindo dados de teste...${NC}"
psql -U postgres -d sistema_escolar -f backend/database/seed.sql

# Criar arquivo .env no backend
echo -e "${BLUE}⚙️ Configurando variáveis de ambiente...${NC}"
cat > backend/.env << EOF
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
EOF

# Instalar dependências do backend
echo -e "${BLUE}📦 Instalando dependências do backend...${NC}"
cd backend
npm install
cd ..

# Instalar dependências do frontend
echo -e "${BLUE}📦 Instalando dependências do frontend...${NC}"
cd frontend
npm install
cd ..

echo -e "${GREEN}✅ Configuração concluída!${NC}"
echo ""
echo -e "${YELLOW}🚀 Para iniciar o sistema:${NC}"
echo ""
echo -e "${BLUE}1. Terminal 1 - Backend:${NC}"
echo "   cd backend"
echo "   npm start"
echo ""
echo -e "${BLUE}2. Terminal 2 - Frontend:${NC}"
echo "   cd frontend"
echo "   npm start"
echo ""
echo -e "${YELLOW}🔐 Usuários de teste:${NC}"
echo "- admin@escola.com / 123456"
echo "- joao.silva@escola.com / 123456"
echo "- pedro.oliveira@escola.com / 123456"
echo "- carlos.ferreira@escola.com / 123456"
echo ""
echo -e "${GREEN}🌐 URLs:${NC}"
echo "- Backend: http://localhost:5000"
echo "- Frontend: http://localhost:3000"
echo ""
echo -e "${YELLOW}⚠️ Nota: Se o PostgreSQL pedir senha, deixe em branco ou configure no arquivo backend/.env${NC}"
