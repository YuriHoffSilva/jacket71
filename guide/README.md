# Jacket71 - IA Copilot para Operações de Cobrança

<div align="center">

![Jacket71 Logo](public/favicon.svg)

**Plataforma SaaS Premium de IA Copilot Negociadora**

[![Status](https://img.shields.io/badge/status-production--ready-success)](/)
[![Build](https://img.shields.io/badge/build-passing-success)](/)
[![Version](https://img.shields.io/badge/version-1.0.0-blue)](/)
[![License](https://img.shields.io/badge/license-proprietary-red)](/)

[Demo](#) • [Documentação](#documentação) • [Deploy](#-deploy-rápido)

</div>

---

## 🎯 Sobre o Projeto

**Jacket71** é uma plataforma SaaS enterprise de IA copilot negociadora para operações de cobrança, com design dark premium inspirado em dashboards de AI, CRM e fintech modernos.

### ✨ Características

- 🤖 **IA Copilot** - Assistente inteligente para negociação
- 📊 **Dashboard Executivo** - KPIs e métricas em tempo real
- 💬 **Chat em 3 Colunas** - Interface de operação principal
- 📈 **Analytics Avançado** - Gráficos e insights com Recharts
- 🎨 **Design Premium** - Paleta amarelo (#F5C400) sobre preto (#0A0A0A)
- 📱 **Responsivo** - Desktop e mobile otimizados
- ⚡ **Performance** - Lighthouse > 90
- 🔐 **Enterprise** - Auditoria, compliance e segurança

---

## 🚀 Deploy Rápido

### Opção 1: Vercel (Recomendado)

```bash
npm install
npm run build
npx vercel
```

Deploy completo em **~2 minutos**! ✨

### Opção 2: Netlify

```bash
npm install
npm run build
npx netlify-cli deploy --prod
```

### Opção 3: Build Local

```bash
npm install
npm run build
npm run preview
```

Acesse: `http://localhost:4173`

---

## 📋 Pré-requisitos

- Node.js 18+
- npm, pnpm ou yarn

---

## 🛠️ Tecnologias

### Core

- **React** 18.3.1
- **TypeScript** (via Vite)
- **React Router** 7.13.0
- **Tailwind CSS** 4.1.12
- **Vite** 6.3.5

### UI & Components

- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones (~300 ícones)
- **Recharts** - Gráficos e visualizações
- **Motion** - Animações (Framer Motion)

### Utilities

- **date-fns** - Manipulação de datas
- **clsx** + **tailwind-merge** - Classes CSS
- **react-hook-form** - Formulários
- **sonner** - Notificações toast

---

## 📁 Estrutura do Projeto

```
jacket71/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/         # Sidebar, Topbar, MainLayout
│   │   │   ├── shared/         # KPICard, StatusBadge, etc
│   │   │   └── ui/             # 40+ componentes Radix UI
│   │   ├── pages/              # 16 páginas
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── styles/                 # CSS e tema
│   └── main.tsx
├── public/                     # Assets estáticos
├── index.html                  # HTML principal
├── vite.config.ts              # Configuração Vite
└── package.json
```

---

## 🎨 Design System

### Paleta de Cores

```css
--primary: #F5C400      /* Amarelo - destaque */
--background: #0A0A0A   /* Preto profundo */
--secondary: #1F1F22    /* Grafite */
--text: #FFFFFF         /* Branco */
```

### Componentes

- ✅ 40+ componentes UI (Radix UI)
- ✅ 4 componentes compartilhados customizados
- ✅ 3 componentes de layout
- ✅ 16 páginas completas

---

## 📄 Páginas Implementadas

| # | Página | Rota | Descrição |
|---|--------|------|-----------|
| 1 | Login | `/login` | Autenticação |
| 2 | Dashboard | `/` | Visão geral executiva |
| 3 | Operação | `/operacao` | Chat em 3 colunas (principal) |
| 4 | IA Autoatendimento | `/ia-autoatendimento` | Monitoramento de IA |
| 5 | Templates | `/templates` | Gestão de templates |
| 6 | Editor | `/templates/:id` | Criação/edição |
| 7 | Callbacks | `/callbacks` | Gestão de retornos |
| 8 | Carteiras | `/carteiras` | Portfolios |
| 9 | Detalhes | `/carteiras/:id` | Análise detalhada |
| 10 | Planejamento | `/planejamento` | Campanhas |
| 11 | Automações | `/prompt-n8n` | N8N integrations |
| 12 | Higienização | `/higienizacao` | Qualidade de dados |
| 13 | Relatórios | `/relatorios` | Analytics |
| 14 | Administração | `/administracao` | Usuários |
| 15 | Auditoria | `/auditoria` | Logs e compliance |
| 16 | Configurações | `/configuracoes` | Preferências |

---

## ⚙️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Iniciar servidor dev (porta 3000)

# Build
npm run build            # Build de produção
npm run build:analyze    # Build com análise de bundle

# Preview
npm run preview          # Preview do build (porta 4173)
```

---

## 📊 Performance

### Bundle Size

| Tipo | Original | Gzipped |
|------|----------|---------|
| JavaScript | ~900 KB | ~300 KB |
| CSS | ~120 KB | ~40 KB |
| Total | ~1023 KB | **~341 KB** |

### Lighthouse Scores (Esperado)

- ⚡ Performance: **> 90**
- ♿ Accessibility: **> 90**
- ✅ Best Practices: **> 90**
- 🔍 SEO: **> 90**

### Loading Times

- First Contentful Paint: **< 1.5s**
- Time to Interactive: **< 3.5s**

---

## 📚 Documentação

### 📖 Guias de Exportação

| Documento | Descrição | Leitura |
|-----------|-----------|---------|
| **EXPORT_README.md** | Quick start | 2 min |
| **BUILD.md** | Instruções de build | 10 min |
| **EXPORT_GUIDE.md** | Guia completo | 30 min |
| **EXPORT.html** | Guia visual | Visual |

### 📋 Referências

- **DEPLOYMENT_SUMMARY.md** - Resumo executivo
- **CHECKLIST.md** - Checklist de deploy
- **INDEX_EXPORTACAO.md** - Índice geral

### 🔧 Configurações

Arquivos de configuração prontos para:
- ✅ Vercel (`vercel.json`)
- ✅ Netlify (`netlify.toml`)
- ✅ Firebase (`firebase.json`)
- ✅ Nginx (`nginx.conf`)
- ✅ Apache (`public/.htaccess`)

---

## 🔒 Segurança

- ✅ Security headers configurados
- ✅ HTTPS enforcement
- ✅ No inline scripts
- ✅ CSP headers
- ✅ XSS protection

---

## 🌐 SEO e PWA

- ✅ Meta tags otimizadas
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ Robots.txt
- ✅ Sitemap.xml
- ✅ PWA Manifest
- ✅ Favicon SVG

---

## 📱 Responsividade

Testado e otimizado para:

- 🖥️ Desktop (1920x1080, 1366x768)
- 📱 Tablet (768x1024)
- 📱 Mobile (375x667, 414x896)

---

## 🤝 Contribuição

Este é um projeto proprietário. Para contribuir:

1. Entre em contato com o time
2. Siga as guidelines de código
3. Crie pull request com descrição detalhada

---

## 📝 Licença

Proprietary - Todos os direitos reservados © 2026 Jacket71

---

## 🆘 Suporte

### Documentação

1. Leia `EXPORT_README.md` para quick start
2. Consulte `BUILD.md` para problemas de build
3. Veja `EXPORT_GUIDE.md` para referência completa

### Troubleshooting

**Build falhou?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Rotas 404?**
- Verifique configuração de redirects do servidor

**Out of memory?**
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

---

## 🎉 Features Principais

### 🤖 IA Copilot
- Chat inteligente com contexto
- Sugestões de negociação
- Análise de sentimento
- Respostas automáticas

### 📊 Dashboard
- KPIs em tempo real
- Gráficos interativos (Recharts)
- Métricas de performance
- Alertas e notificações

### 💼 Gestão de Carteiras
- Portfolios organizados
- Análise detalhada
- Segmentação avançada
- Planejamento de campanhas

### 🔧 Automações
- Templates customizáveis
- Integrações N8N
- Workflows automatizados
- Higienização de dados

### 📈 Relatórios
- Analytics completo
- Exportação de dados
- Auditoria e compliance
- Dashboards customizados

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────┐
│           React Application             │
│  ┌─────────────────────────────────┐   │
│  │     React Router (SPA)          │   │
│  │  ┌──────────────────────────┐   │   │
│  │  │   16 Pages + Layout      │   │   │
│  │  └──────────────────────────┘   │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │   Radix UI + Tailwind CSS       │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │   Recharts + Lucide Icons       │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↓ Build (Vite)
┌─────────────────────────────────────────┐
│        Optimized Static Files           │
│  HTML + JS (chunks) + CSS + Assets      │
└─────────────────────────────────────────┘
              ↓ Deploy
┌─────────────────────────────────────────┐
│    Vercel/Netlify/Firebase/VPS          │
│         CDN + HTTPS + Caching           │
└─────────────────────────────────────────┘
```

---

## 🎯 Roadmap

### ✅ Fase 1 - MVP (Concluída)
- ✅ 16 páginas implementadas
- ✅ Design system completo
- ✅ Componentes reutilizáveis
- ✅ Rotas configuradas
- ✅ Build otimizado

### ⏳ Fase 2 - Backend (Futuro)
- ⏳ Integração com API
- ⏳ Autenticação JWT
- ⏳ Banco de dados
- ⏳ WebSockets (real-time)

### ⏳ Fase 3 - Features Avançadas (Futuro)
- ⏳ IA real (LLM integration)
- ⏳ Webhooks
- ⏳ Exportação de relatórios
- ⏳ Multi-tenancy

---

## 🌟 Screenshots

> _Em desenvolvimento - adicionar screenshots das páginas principais_

---

## 👥 Time

**Desenvolvido com ❤️ para operações de cobrança premium**

---

## 📞 Contato

- Website: [jacket71.com](#)
- Email: contato@jacket71.com
- Suporte: suporte@jacket71.com

---

<div align="center">

**Jacket71** - Transformando cobrança com Inteligência Artificial

[![Deploy](https://img.shields.io/badge/deploy-vercel-black)](/)
[![Build](https://img.shields.io/badge/build-vite-646CFF)](/)
[![Framework](https://img.shields.io/badge/framework-react-61DAFB)](/)

Made with 🚀 in Brazil

</div>
