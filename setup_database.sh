#!/bin/bash

echo "🔧 Configurando Sistema Escolar..."

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}📋 Verificando PostgreSQL...${NC}"

# Verificar se PostgreSQL está rodando
if ! pg_isready -U postgres > /dev/null 2>&1; then
    echo -e "${RED}❌ PostgreSQL não está rodando. Inicie o PostgreSQL primeiro.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ PostgreSQL está rodando${NC}"

# Criar banco de dados se não existir
echo -e "${YELLOW}🗄️ Criando banco de dados...${NC}"
psql -U postgres -c "CREATE DATABASE sistema_escolar;" 2>/dev/null || echo "Banco já existe"

# Executar schema
echo -e "${YELLOW}📊 Executando schema...${NC}"
psql -U postgres -d sistema_escolar -f backend/database/schema.sql

# Executar seed
echo -e "${YELLOW}🌱 Inserindo dados de teste...${NC}"
psql -U postgres -d sistema_escolar -f backend/database/seed.sql

# Criar arquivo .env no backend
echo -e "${YELLOW}⚙️ Configurando variáveis de ambiente...${NC}"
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

echo -e "${GREEN}✅ Configuração concluída!${NC}"
echo ""
echo -e "${YELLOW}🚀 Próximos passos:${NC}"
echo "1. Configure a senha do PostgreSQL no arquivo backend/.env"
echo "2. Inicie o backend: cd backend && npm start"
echo "3. Inicie o frontend: cd frontend && npm start"
echo ""
echo -e "${YELLOW}🔐 Usuários de teste:${NC}"
echo "- admin@escola.com / 123456"
echo "- joao.silva@escola.com / 123456"
echo "- pedro.oliveira@escola.com / 123456"
echo "- carlos.ferreira@escola.com / 123456"
