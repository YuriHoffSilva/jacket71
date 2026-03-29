# 🔨 BUILD - Jacket71

Guia simplificado de build e exportação da plataforma Jacket71.

---

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm, pnpm ou yarn
- Conexão com internet (para instalar dependências)

---

## 🚀 Build em 3 Passos

### 1️⃣ Instalar Dependências

```bash
npm install
```

ou

```bash
pnpm install
```

ou

```bash
yarn install
```

### 2️⃣ Executar Build

```bash
npm run build
```

Aguarde o processo concluir. Você verá:

```
✓ building for production...
✓ 1234 modules transformed.
dist/index.html                   0.84 kB
dist/assets/index-abc123.js      287.45 kB │ gzip: 92.31 kB
dist/assets/index-def456.css      38.12 kB │ gzip: 8.45 kB
✓ built in 12.34s
```

### 3️⃣ Testar Build Localmente

```bash
npm run preview
```

ou

```bash
npx serve dist
```

Acesse: `http://localhost:4173` ou `http://localhost:3000`

---

## 📦 Arquivos Gerados

Todos os arquivos estarão na pasta **`/dist`**:

```
dist/
├── index.html              ← HTML principal otimizado
├── assets/
│   ├── index-[hash].js     ← JavaScript compilado (~300 KB gzip)
│   ├── index-[hash].css    ← CSS compilado (~40 KB gzip)
│   ├── react-vendor-[hash].js
│   ├── ui-vendor-[hash].js
│   └── chart-vendor-[hash].js
├── favicon.svg
├── manifest.json
├── robots.txt
└── sitemap.xml
```

**Estes arquivos estão prontos para upload em qualquer servidor web!**

---

## 🌐 Deploy

Escolha uma plataforma e siga as instruções:

### **Vercel** (Mais Rápido)

```bash
npx vercel
```

Siga as instruções interativas. Deploy em ~2 minutos.

### **Netlify**

```bash
npx netlify-cli deploy --prod
```

Ou faça drag & drop da pasta `dist/` em [netlify.com/drop](https://netlify.com/drop)

### **Firebase**

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### **AWS S3 + CloudFront**

```bash
aws s3 sync dist/ s3://seu-bucket
aws cloudfront create-invalidation --distribution-id SEU_ID --paths "/*"
```

### **GitHub Pages**

```bash
npm install -D gh-pages
npx gh-pages -d dist
```

### **Servidor Próprio (VPS)**

**Upload via FTP/SFTP:**
1. Upload todos os arquivos de `dist/` para `/var/www/html/`
2. Configure Apache/Nginx (ver `/nginx.conf` ou `/public/.htaccess`)
3. Acesse seu domínio

---

## ⚙️ Otimizações Aplicadas

O build já inclui automaticamente:

- ✅ **Minificação** de JavaScript e CSS
- ✅ **Code Splitting** (chunks separados)
- ✅ **Tree Shaking** (remover código não usado)
- ✅ **Compressão** Terser
- ✅ **Cache Busting** (hashes nos nomes)
- ✅ **Remoção** de console.logs
- ✅ **Otimização** de assets

---

## 🔍 Verificação de Qualidade

Após build, execute:

```bash
npx serve dist
```

Depois, abra o DevTools e execute Lighthouse:

1. Abra Chrome DevTools (F12)
2. Aba "Lighthouse"
3. Clique "Analyze page load"

**Métricas esperadas:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

---

## 🐛 Problemas Comuns

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### "Out of memory"
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

### "Permission denied"
```bash
sudo chown -R $USER:$USER .
npm run build
```

### Rotas 404 em produção
Configure redirects do servidor (ver `/EXPORT_GUIDE.md`)

---

## 📊 Tamanho do Bundle

| Arquivo | Tamanho Original | Gzipped |
|---------|------------------|---------|
| JavaScript | ~900 KB | ~300 KB |
| CSS | ~120 KB | ~40 KB |
| HTML | ~3 KB | ~1 KB |
| **Total** | **~1023 KB** | **~341 KB** |

---

## 🎯 Próximos Passos

Após build bem-sucedido:

1. ✅ Testar localmente (`npm run preview`)
2. ✅ Fazer deploy em plataforma escolhida
3. ✅ Configurar domínio customizado
4. ✅ Configurar SSL/HTTPS (automático em Vercel/Netlify)
5. ✅ Adicionar analytics (ver `/EXPORT_GUIDE.md`)
6. ✅ Configurar monitoramento de erros

---

## 📚 Documentação Adicional

- **Guia Completo de Exportação:** `/EXPORT_GUIDE.md`
- **Quick Start:** `/EXPORT_README.md`
- **Configuração Vite:** `/vite.config.ts`

---

## 🆘 Suporte

Problemas no build?

1. Verifique Node.js: `node --version` (deve ser 18+)
2. Limpe cache: `rm -rf node_modules .vite dist`
3. Reinstale: `npm install`
4. Tente novamente: `npm run build`

Se persistir, verifique os logs detalhados:

```bash
npm run build --verbose
```

---

**Jacket71** - Build Otimizado para Produção 🚀

Build Date: 2026-03-28
