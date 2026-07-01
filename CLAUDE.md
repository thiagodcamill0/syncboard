# SyncBoard — Contexto do Projeto

## Visão geral

SyncBoard é uma **base de UI/UX genérica e reutilizável**. Interface dark, minimalista e premium, construída com HTML, CSS e JavaScript puro — sem frameworks, sem build step, sem dependências de runtime.

Não é um produto: é o esqueleto visual pronto para receber um. Toda regra de negócio, dado real e integração de backend deve ser adicionada por cima desta base.

## Estilo visual

- Tema dark absoluto: fundos `#0a0a0a`, `#111111`, `#181818` (ver `css/global.css`)
- Accent: roxo-índigo `#6366f1`
- Bordas sutis (`#252525`), glassmorphism leve, sombras suaves
- Tipografia: Inter, 11–15px, peso 400–700
- Todos os tokens ficam em `:root` de `css/global.css` — mude lá para retematizar

## Princípios de UX

- Feedback visual imediato: opacidade, scale, transições 0.15–0.25s ease
- Sidebar colapsável com estado persistido em `localStorage`
- Ações inline; evitar modais/popovers sem interação explícita

## Arquitetura

```
├── index.html        # Painel (dashboard)
├── analytics.html    # Gráfico SVG + métricas (dados de exemplo)
├── table.html        # Listagem com toolbar/filtros/busca
├── activity.html     # Feed de atividade
├── settings.html     # Formulário de preferências
├── profile.html      # Conta do usuário
├── login.html        # Autenticação (visual, sem backend)
├── css/  → global.css, dashboard.css, analytics.css, login.css, profile.css
└── js/   → sidebar.js, analytics.js, login.js, profile.js
```

A sidebar é duplicada em cada página (padrão sem build). Ao alterá-la, replique em todas as páginas.

## Componentes reutilizáveis (em dashboard.css)

Sidebar/nav, topbar, `.stat-card`, `.dash-block`, `.data-table` + `.pill`, `.quick-link`,
`.sys-status-*`, `.feed`, `.toolbar`/`.search-box`, `.form-input`/`.form-select`/`.form-textarea`,
`.switch`, `.btn`/`.btn-primary`/`.btn-ghost`, `.modal`, `.brand-mark`.

## O que evitar

- Nunca adicionar frameworks (React, Vue, etc.)
- Nunca introduzir build step ou dependências npm de runtime
- Nunca usar cores claras/saturadas fora do sistema de tokens
- Manter o conteúdo genérico: dados aqui são apenas exemplos de demonstração
