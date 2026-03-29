#!/bin/bash

# Jacket71 - Build Script
# Automated build process for production deployment

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Banner
echo -e "${YELLOW}"
echo "╔════════════════════════════════════════╗"
echo "║         JACKET71 - BUILD SCRIPT        ║"
echo "║   IA Copilot para Operações de Cobrança║"
echo "╚════════════════════════════════════════╝"
echo -e "${NC}"

# Check Node.js version
echo -e "${BLUE}[1/6] Verificando Node.js...${NC}"
NODE_VERSION=$(node --version)
echo "✓ Node.js $NODE_VERSION detectado"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠ node_modules não encontrado${NC}"
    echo -e "${BLUE}[2/6] Instalando dependências...${NC}"
    npm install
else
    echo -e "${GREEN}✓ node_modules encontrado${NC}"
    echo -e "${BLUE}[2/6] Pulando instalação de dependências${NC}"
fi

# Clean previous build
echo -e "${BLUE}[3/6] Limpando build anterior...${NC}"
if [ -d "dist" ]; then
    rm -rf dist
    echo "✓ Pasta dist/ removida"
else
    echo "✓ Nenhum build anterior encontrado"
fi

# Run build
echo -e "${BLUE}[4/6] Executando build de produção...${NC}"
npm run build

# Check if build succeeded
if [ ! -d "dist" ]; then
    echo -e "${RED}✗ Build falhou! Pasta dist/ não foi criada${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Build concluído com sucesso!${NC}"

# Get build size
echo -e "${BLUE}[5/6] Analisando tamanho do build...${NC}"
BUILD_SIZE=$(du -sh dist | cut -f1)
echo "📦 Tamanho total: $BUILD_SIZE"

# List main files
echo ""
echo "📄 Arquivos principais:"
ls -lh dist/index.html 2>/dev/null || echo "  - index.html não encontrado"
ls -lh dist/assets/*.js 2>/dev/null | head -n 3 | awk '{print "  - " $9 " (" $5 ")"}'
ls -lh dist/assets/*.css 2>/dev/null | head -n 3 | awk '{print "  - " $9 " (" $5 ")"}'

# Final summary
echo ""
echo -e "${BLUE}[6/6] Resumo do Build${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}✓ Build completado com sucesso!${NC}"
echo "📁 Arquivos em: ./dist/"
echo "📊 Tamanho: $BUILD_SIZE"
echo ""
echo -e "${YELLOW}Próximos passos:${NC}"
echo "  1. Testar localmente: npm run preview"
echo "  2. Deploy: npx vercel ou npx netlify-cli deploy"
echo "  3. Ver guia completo: cat EXPORT_GUIDE.md"
echo ""
echo -e "${GREEN}╔════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║    BUILD PRONTO PARA PRODUÇÃO! 🚀      ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════╝${NC}"
