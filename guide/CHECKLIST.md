# ✅ Checklist de Exportação - Jacket71

Use este checklist para garantir que tudo está pronto para produção.

---

## 📋 Pré-Build

- [ ] Node.js 18+ instalado (`node --version`)
- [ ] Dependências instaladas (`npm install`)
- [ ] Código commitado no Git
- [ ] Testes executados (se aplicável)
- [ ] Variáveis de ambiente configuradas (`.env`)

---

## 🔨 Build

- [ ] Build executado sem erros (`npm run build`)
- [ ] Pasta `/dist` criada com sucesso
- [ ] Tamanho do bundle verificado (< 500 KB gzipped)
- [ ] Arquivos HTML, JS e CSS gerados
- [ ] Favicon e manifest presentes

---

## 🧪 Testes Locais

- [ ] Preview local funcionando (`npm run preview`)
- [ ] Todas as 16 páginas carregando corretamente:
  - [ ] Login (`/login`)
  - [ ] Dashboard (`/`)
  - [ ] Operação (`/operacao`)
  - [ ] IA Autoatendimento (`/ia-autoatendimento`)
  - [ ] Templates (`/templates`)
  - [ ] Callbacks (`/callbacks`)
  - [ ] Carteiras (`/carteiras`)
  - [ ] Planejamento (`/planejamento`)
  - [ ] Automações (`/prompt-n8n`)
  - [ ] Higienização (`/higienizacao`)
  - [ ] Relatórios (`/relatorios`)
  - [ ] Administração (`/administracao`)
  - [ ] Auditoria (`/auditoria`)
  - [ ] Configurações (`/configuracoes`)
  - [ ] 404 (página não encontrada)
- [ ] Rotas funcionando (navegação entre páginas)
- [ ] Layout responsivo (mobile + desktop)
- [ ] Dark theme aplicado corretamente
- [ ] Gráficos renderizando (Recharts)
- [ ] Ícones carregando (Lucide React)
- [ ] Sem erros no console

---

## 🎨 Visual e UX

- [ ] Paleta de cores (#F5C400, #0A0A0A, #1F1F22) aplicada
- [ ] Sidebar funcionando
- [ ] Topbar funcionando
- [ ] Componentes compartilhados funcionando:
  - [ ] KPICard
  - [ ] StatusBadge
  - [ ] EmptyState
  - [ ] LoadingCard
- [ ] Animações suaves
- [ ] Loading states implementados
- [ ] Mensagens de erro adequadas

---

## 🔐 Segurança e SEO

- [ ] Meta tags configuradas (title, description, OG)
- [ ] Favicon configurado
- [ ] Manifest.json (PWA) configurado
- [ ] robots.txt presente
- [ ] sitemap.xml presente
- [ ] Security headers configurados
- [ ] HTTPS habilitado (em produção)
- [ ] CSP headers configurados (opcional)

---

## 🌐 Deploy

- [ ] Plataforma escolhida (Vercel/Netlify/Firebase/etc)
- [ ] Deploy executado com sucesso
- [ ] URL de produção funcionando
- [ ] Redirects SPA configurados corretamente
- [ ] Domínio customizado configurado (se aplicável)
- [ ] SSL/HTTPS ativo
- [ ] CDN ativo (automático em Vercel/Netlify)

---

## 📊 Performance

- [ ] Lighthouse executado
  - [ ] Performance > 90
  - [ ] Accessibility > 90
  - [ ] Best Practices > 90
  - [ ] SEO > 90
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 4s
- [ ] Bundle JS < 500 KB (gzipped)
- [ ] Bundle CSS < 100 KB (gzipped)
- [ ] Imagens otimizadas

---

## 🔧 Configurações de Servidor

- [ ] Arquivo de configuração presente:
  - [ ] `vercel.json` (se Vercel)
  - [ ] `netlify.toml` (se Netlify)
  - [ ] `firebase.json` (se Firebase)
  - [ ] `nginx.conf` (se Nginx)
  - [ ] `.htaccess` (se Apache)
- [ ] Redirects SPA funcionando
- [ ] Cache headers configurados
- [ ] Compressão gzip/brotli ativa
- [ ] Security headers ativos

---

## 📈 Monitoramento (Opcional)

- [ ] Analytics configurado (Google Analytics/Mixpanel)
- [ ] Error tracking configurado (Sentry/LogRocket)
- [ ] Uptime monitoring (UptimeRobot/Pingdom)
- [ ] Performance monitoring (Vercel Analytics/etc)

---

## 📱 Testes Cross-Browser

- [ ] Chrome/Edge (Windows)
- [ ] Safari (macOS/iOS)
- [ ] Firefox
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

---

## 📱 Testes Responsivos

- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] Mobile Large (414x896)

---

## 📄 Documentação

- [ ] README.md atualizado
- [ ] EXPORT_GUIDE.md revisado
- [ ] BUILD.md revisado
- [ ] Changelog criado (se aplicável)
- [ ] Comentários no código (se necessário)

---

## 🚀 Pós-Deploy

- [ ] URL de produção testada
- [ ] Compartilhar com stakeholders
- [ ] Backup do código fonte
- [ ] Documentar credenciais (se aplicável)
- [ ] Configurar CI/CD (GitHub Actions)
- [ ] Configurar auto-deploy (Vercel/Netlify)

---

## ✅ Final

- [ ] Tudo funcionando em produção
- [ ] Performance satisfatória
- [ ] Sem erros críticos
- [ ] Documentação completa
- [ ] Time notificado

---

## 🎉 Pronto para Produção!

Quando todos os itens acima estiverem marcados, o **Jacket71** está pronto para uso em produção!

---

**Data de Deploy:** ___/___/______

**Deployed by:** _________________

**URL de Produção:** _________________

**Notas:**
_____________________________________________
_____________________________________________
_____________________________________________

---

**Jacket71** - IA Copilot para Operações de Cobrança
Versão 1.0.0 | 2026-03-28
