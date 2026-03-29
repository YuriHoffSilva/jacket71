# 📦 Guia de Exportação - Jacket71

## 🎯 Visão Geral

Este guia explica como exportar a plataforma **Jacket71** como HTML estático para demonstração, apresentação ou hospedagem.

---

## 🚀 Método 1: Build de Produção (Recomendado)

### Passo 1: Instalar Dependências

```bash
npm install
# ou
pnpm install
# ou
yarn install
```

### Passo 2: Build de Produção

```bash
npm run build
# ou
pnpm build
# ou
yarn build
```

### Passo 3: Arquivos Gerados

O Vite gerará os arquivos otimizados na pasta `/dist`:

```
dist/
├── index.html          # HTML principal
├── assets/
│   ├── index-[hash].js    # JavaScript compilado e minificado
│   ├── index-[hash].css   # CSS compilado e minificado
│   └── [outros assets]    # Imagens, fontes, etc.
└── ...
```

### Passo 4: Testar Localmente

```bash
# Usando Python
python -m http.server 8000 -d dist

# Usando Node.js (npx)
npx serve dist

# Usando PHP
php -S localhost:8000 -t dist
```

Acesse: `http://localhost:8000`

### Passo 5: Deploy

Os arquivos da pasta `dist/` podem ser hospedados em:

- **Vercel** (recomendado para React Router)
- **Netlify** (com redirects para SPA)
- **GitHub Pages**
- **AWS S3 + CloudFront**
- **Firebase Hosting**
- **Cloudflare Pages**
- Qualquer servidor web estático

---

## 📋 Método 2: HTML Standalone (Demo Rápida)

Para criar uma versão HTML única para demonstração rápida (sem build), use o arquivo já gerado:

### Estrutura

```
jacket71-demo/
├── index.html           # Arquivo HTML principal
├── assets/              # Copie da pasta /dist/assets após build
├── favicon.svg          # Ícone da aplicação
└── og-image.png         # Imagem para redes sociais
```

### Limitações

- Requer servidor web (não funciona abrindo index.html direto)
- Módulos ES6 precisam de servidor HTTP/HTTPS
- Rotas precisam de configuração especial

---

## ⚙️ Configurações Importantes

### 1. Configuração do Vite (vite.config.ts)

Certifique-se de que o `vite.config.ts` está configurado corretamente:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/', // Altere se hospedar em subpasta
  build: {
    outDir: 'dist',
    sourcemap: false, // true para debug
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          'chart-vendor': ['recharts'],
        },
      },
    },
  },
});
```

### 2. Configuração de Rotas SPA

Para que as rotas do React Router funcionem corretamente:

#### Vercel (`vercel.json`)

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

#### Netlify (`netlify.toml` ou `_redirects`)

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Ou crie `public/_redirects`:

```
/*    /index.html   200
```

#### Apache (`.htaccess`)

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Nginx (`nginx.conf`)

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

---

## 🎨 Customizações para Exportação

### 1. Alterar Base URL

Se hospedar em subpasta (ex: `https://exemplo.com/jacket71/`):

```typescript
// vite.config.ts
export default defineConfig({
  base: '/jacket71/',
  // ...
});
```

### 2. Adicionar Analytics

Edite `/index.html` e substitua o comentário de analytics:

```html
<script>
  // Google Analytics
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

### 3. Adicionar Favicon

Crie `/public/favicon.svg`:

```svg
<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="6" fill="#0A0A0A"/>
  <text x="16" y="22" font-family="Arial" font-size="14" font-weight="700" 
        fill="#F5C400" text-anchor="middle">J71</text>
</svg>
```

### 4. Adicionar OG Image

Crie uma imagem `/public/og-image.png` (1200x630px) para compartilhamento social.

---

## 📊 Otimizações de Performance

### 1. Lazy Loading de Rotas

```typescript
// src/app/routes.tsx
import { lazy } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const Operation = lazy(() => import('./pages/Operation').then(m => ({ default: m.Operation })));
// ...
```

### 2. Code Splitting

Já configurado no `vite.config.ts` com `manualChunks`.

### 3. Compressão

Habilite gzip/brotli no servidor:

```bash
# Nginx
gzip on;
gzip_types text/css application/javascript application/json;

# Apache
AddOutputFilterByType DEFLATE text/html text/css application/javascript
```

### 4. Cache Headers

```nginx
# Nginx
location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

---

## 🔍 Checklist de Exportação

- [ ] Build executado com sucesso (`npm run build`)
- [ ] Todos os assets carregando corretamente
- [ ] Rotas funcionando (testado localmente)
- [ ] Favicon adicionado
- [ ] Meta tags configuradas (SEO, OG)
- [ ] Analytics configurado (opcional)
- [ ] Configuração de servidor para SPA
- [ ] Testado em diferentes navegadores
- [ ] Performance otimizada (Lighthouse > 90)
- [ ] Responsivo (mobile + desktop)

---

## 🌐 Plataformas de Deploy Recomendadas

### 1. Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy de produção
vercel --prod
```

**Vantagens:**
- Configuração automática para React Router
- CDN global
- HTTPS automático
- Preview deployments
- Zero config

### 2. Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy de produção
netlify deploy --prod
```

**Vantagens:**
- Redirects automáticos
- Forms handling
- Functions serverless
- CDN global

### 3. GitHub Pages

```bash
# Instalar gh-pages
npm i -D gh-pages

# Adicionar script no package.json
"deploy": "vite build && gh-pages -d dist"

# Deploy
npm run deploy
```

**Limitações:**
- Requer configuração adicional para rotas
- Base URL = `/<repository-name>/`

### 4. AWS S3 + CloudFront

```bash
# Build
npm run build

# Upload para S3
aws s3 sync dist/ s3://bucket-name

# Invalidar CloudFront cache
aws cloudfront create-invalidation --distribution-id ID --paths "/*"
```

### 5. Firebase Hosting

```bash
# Instalar Firebase CLI
npm i -g firebase-tools

# Login
firebase login

# Inicializar
firebase init hosting

# Deploy
firebase deploy
```

---

## 🐛 Troubleshooting

### Problema: Rotas 404 em produção

**Solução:** Configure redirects do servidor (ver seção "Configuração de Rotas SPA")

### Problema: Assets não carregando

**Solução:** Verifique o `base` no `vite.config.ts` e paths absolutos vs relativos

### Problema: CSS não aplicado

**Solução:** Verifique se os imports CSS estão no `main.tsx`:

```typescript
import './styles/index.css';
```

### Problema: Fontes não carregando

**Solução:** Verifique se as fontes estão em `/public` ou importadas corretamente em `/src/styles/fonts.css`

### Problema: Ambiente de desenvolvimento vs produção

**Solução:** Use variáveis de ambiente:

```typescript
const API_URL = import.meta.env.PROD 
  ? 'https://api.jacket71.com' 
  : 'http://localhost:3000';
```

---

## 📈 Métricas de Performance Esperadas

Após build otimizado:

- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.5s
- **Lighthouse Performance:** > 90
- **Bundle Size (JS):** ~200-400 KB (gzipped)
- **Bundle Size (CSS):** ~30-50 KB (gzipped)

---

## 📞 Suporte

Para dúvidas ou problemas na exportação:

1. Verifique este guia completo
2. Consulte a documentação do [Vite](https://vitejs.dev/)
3. Consulte a documentação do [React Router](https://reactrouter.com/)
4. Verifique os logs de build: `npm run build --verbose`

---

## 🎉 Próximos Passos

Após exportação bem-sucedida:

1. **Configurar domínio customizado** (ex: `app.jacket71.com`)
2. **Configurar SSL/HTTPS** (automático em Vercel/Netlify)
3. **Configurar analytics** (Google Analytics, Mixpanel, etc.)
4. **Configurar monitoramento** (Sentry, LogRocket, etc.)
5. **Configurar CI/CD** (GitHub Actions, GitLab CI, etc.)
6. **Criar ambiente de staging** para testes

---

**Jacket71** - IA Copilot para Operações de Cobrança 🚀

Versão: 1.0.0 | Última atualização: 2026-03-28
