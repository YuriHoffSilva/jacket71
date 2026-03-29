# 🚀 Jacket71 - Cheat Sheet

Referência rápida de comandos e informações essenciais.

---

## ⚡ Quick Commands

### Build & Deploy

```bash
# Build completo
npm install && npm run build

# Deploy Vercel (mais rápido)
npx vercel

# Deploy Netlify
npx netlify-cli deploy --prod

# Deploy Firebase
firebase deploy

# Teste local
npm run preview
```

---

## 📦 Scripts NPM

```bash
npm run dev              # Dev server (porta 3000)
npm run build            # Build produção
npm run preview          # Preview build (porta 4173)
npm run build:analyze    # Build com análise
```

---

## 📁 Estrutura

```
jacket71/
├── src/app/
│   ├── components/      # UI components
│   ├── pages/           # 16 páginas
│   ├── App.tsx          # Root
│   └── routes.tsx       # Rotas
├── public/              # Assets
├── index.html           # Entry
└── vite.config.ts       # Config
```

---

## 🎨 Cores

```css
#F5C400  /* Primária - Amarelo */
#0A0A0A  /* Background - Preto */
#1F1F22  /* Secondary - Grafite */
#FFFFFF  /* Texto claro */
```

---

## 🗺️ Rotas

| Rota | Página |
|------|--------|
| `/login` | Login |
| `/` | Dashboard |
| `/operacao` | Operação |
| `/ia-autoatendimento` | IA Monitoring |
| `/templates` | Templates |
| `/templates/:id` | Editor |
| `/callbacks` | Callbacks |
| `/carteiras` | Portfolios |
| `/carteiras/:id` | Detalhes |
| `/planejamento` | Planejamento |
| `/prompt-n8n` | Automações |
| `/higienizacao` | Higienização |
| `/relatorios` | Relatórios |
| `/administracao` | Admin |
| `/auditoria` | Auditoria |
| `/configuracoes` | Config |

---

## 📊 Bundle Size

| Tipo | Gzipped |
|------|---------|
| JS | ~300 KB |
| CSS | ~40 KB |
| Total | ~341 KB |

---

## ⚙️ Tech Stack

- **React** 18.3.1
- **React Router** 7.13.0
- **Tailwind CSS** 4.1.12
- **Radix UI** (componentes)
- **Recharts** (gráficos)
- **Lucide** (ícones)
- **Vite** 6.3.5

---

## 🔧 Configurações

### Vercel
```json
// vercel.json já criado
npx vercel
```

### Netlify
```toml
# netlify.toml já criado
npx netlify-cli deploy
```

### Apache
```apache
# public/.htaccess já criado
# Upload dist/ para servidor
```

### Nginx
```nginx
# nginx.conf já criado
# Copiar configuração
```

---

## 📚 Documentação

| Arquivo | Uso |
|---------|-----|
| **EXPORT_README.md** | Quick start (2 min) |
| **BUILD.md** | Build guide (10 min) |
| **EXPORT_GUIDE.md** | Completo (30 min) |
| **EXPORT.html** | Visual |
| **CHECKLIST.md** | Checklist deploy |

---

## 🐛 Troubleshooting

### Build falhou
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Rotas 404
- Configure redirects SPA
- Ver: EXPORT_GUIDE.md

### Out of memory
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

---

## 🎯 Performance

- **FCP:** < 1.5s
- **TTI:** < 3.5s
- **Lighthouse:** > 90
- **Bundle:** < 500 KB

---

## 🔒 Segurança

- ✅ HTTPS
- ✅ Security headers
- ✅ No inline scripts
- ✅ CSP headers

---

## 📱 Responsivo

- Desktop: 1920x1080, 1366x768
- Tablet: 768x1024
- Mobile: 375x667, 414x896

---

## 🚀 Deploy 1-Liner

```bash
npm i && npm run build && npx vercel
```

**Tempo:** ~2 minutos ✨

---

## 📞 Links Rápidos

- Docs: `/EXPORT_GUIDE.md`
- Build: `/BUILD.md`
- Index: `/INDEX_EXPORTACAO.md`
- Checklist: `/CHECKLIST.md`

---

## ✅ Checklist Rápido

- [ ] `npm install`
- [ ] `npm run build`
- [ ] `npm run preview`
- [ ] Deploy escolhido
- [ ] Rotas funcionando
- [ ] Performance ok

---

**Jacket71** - Pronto em 2 minutos! 🎉
