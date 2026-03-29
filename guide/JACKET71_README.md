# Jacket71 - Plataforma IA Copilot Negociadora

## Visão Geral

Jacket71 é uma plataforma enterprise SaaS de IA copilot negociadora para operações de cobrança, negociação, acompanhamento de conversas, supervisão de IAs de autoatendimento, planejamento estratégico e administração operacional.

## Características Principais

### 🎨 Design Premium Dark Theme
- Paleta de cores: Amarelo (#F5C400) sobre preto profundo (#0A0A0A)
- Interface sofisticada inspirada em dashboards de AI, CRM e fintech
- Componentes enterprise com alta densidade informacional
- Glow amarelo sutil em pontos estratégicos

### 🤖 IA Copilot em Tempo Real
- Análise de sentimento durante conversas
- Sugestões de resposta inteligentes
- Probabilidade de fechamento
- Detecção de objeções e riscos
- Compliance automático

### 📊 Dashboard Executivo
- Métricas principais de performance
- Ranking de operadores e IAs
- Alertas críticos operacionais
- Timeline de eventos
- Centro de insights da IA

### 💬 Operação com Chat Inteligente
- Interface em três colunas: conversas / chat / IA copilot
- Histórico completo de mensagens
- Tags de prioridade e fase
- Análise em tempo real pela IA
- Sugestões de templates

### 🎯 Módulos Principais

#### Gestão Operacional
- **Operação**: Chat com IA copilot negociadora
- **IA Autoatendimento**: Monitoramento de agentes autônomos
- **Templates**: Biblioteca de mensagens inteligentes
- **Callbacks**: Análise de performance de retornos

#### Gestão Estratégica
- **Carteiras e Fases**: Organização por segmento
- **Planejamento**: Estratégias operacionais
- **Prompt n8n**: Configuração de automações
- **Higienização**: Regras de limpeza de dados

#### Controle e Governança
- **Relatórios**: Analytics completo
- **Administração**: Gestão de usuários e permissões
- **Auditoria**: Logs e trilhas de alterações
- **Configurações**: Personalização do sistema

## Tecnologias

- **React** com TypeScript
- **React Router** 7 (Data Mode)
- **Tailwind CSS** v4
- **Recharts** para gráficos
- **Radix UI** para componentes
- **Lucide React** para ícones

## Estrutura de Rotas

```
/login                  - Autenticação
/                       - Dashboard Executivo
/operacao               - Chat com IA Copilot
/ia-autoatendimento     - Supervisão de IAs
/templates              - Gestão de Templates
/templates/:id          - Editor de Template
/callbacks              - Análise de Callbacks
/carteiras              - Gestão de Carteiras
/carteiras/:id          - Detalhe da Carteira
/planejamento           - Planejamento Estratégico
/prompt-n8n             - Configuração de Prompts
/higienizacao           - Regras de Higienização
/relatorios             - Relatórios e Analytics
/administracao          - Gestão de Usuários
/auditoria              - Logs e Auditoria
/configuracoes          - Configurações Gerais
```

## Paleta de Cores

```css
--yellow-primary: #F5C400;     /* Amarelo principal */
--yellow-accent: #FFD84D;      /* Amarelo hover */
--black-deep: #0A0A0A;         /* Preto profundo */
--gray-graphite: #1F1F22;      /* Cinza grafite */
--gray-dark: #2B2B31;          /* Cinza escuro */
--gray-border: #3A3A42;        /* Cinza borda */
--text-white: #F5F5F5;         /* Branco suave */
--text-gray: #A7A7B0;          /* Cinza texto */
--green-success: #22C55E;      /* Verde sucesso */
--orange-alert: #F59E0B;       /* Laranja alerta */
--red-error: #EF4444;          /* Vermelho erro */
--blue-info: #3B82F6;          /* Azul info */
```

## Componentes Reutilizáveis

### Layout
- `MainLayout` - Layout base com sidebar e topbar
- `Sidebar` - Menu lateral com navegação
- `Topbar` - Barra superior contextual

### Shared Components
- `KPICard` - Card de métricas
- `StatusBadge` - Badge de status colorido
- `EmptyState` - Estado vazio
- `LoadingCard` - Skeleton loading

## Funcionalidades por Perfil

### Administrador
- Acesso total ao sistema
- Gestão de usuários e permissões
- Configurações globais
- Auditoria completa

### Supervisor
- Visão executiva de carteiras
- Aprovação de estratégias
- Monitoramento de IAs
- Relatórios completos

### Operador
- Chat com IA copilot
- Uso de templates
- Gestão de callbacks
- Acesso limitado a carteiras

### Analista de IA
- Configuração de prompts
- Monitoramento de IAs
- Ajustes de templates
- Análise de performance

## Dados Mockados

O sistema contém dados fictícios realistas para demonstração:
- Clientes com CPF mascarado
- Operadores e supervisores
- Carteiras operacionais
- Fases de negociação
- Templates de mensagens
- Estratégias de planejamento
- Logs de auditoria
- Métricas e KPIs

## Próximos Passos

Para transformar em produção:
1. Integrar com backend real
2. Implementar autenticação JWT
3. Conectar APIs de WhatsApp/SMS/Email
4. Integrar com n8n para automações
5. Implementar WebSocket para chat real-time
6. Adicionar testes unitários e E2E
7. Configurar CI/CD
8. Adicionar monitoramento e observabilidade

## Licença

Projeto enterprise proprietário - Jacket71
