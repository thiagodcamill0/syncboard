# SyncBoard

Base de interface **premium, moderna e tecnológica** — tema dark, minimalista — construída com HTML, CSS e JavaScript puro. Sem frameworks, sem build step, sem dependências de runtime.

É um ponto de partida genérico e reutilizável: toda a linguagem visual (paleta, tipografia, espaçamentos, componentes, sombras, grid, navegação e microinterações) está pronta, aguardando o conteúdo e a lógica do seu produto.

## Linguagem visual

- **Tema dark absoluto** com fundos em camadas (`#0a0a0a` → `#181818`)
- **Accent** roxo-índigo (`#6366f1`)
- **Tipografia** Inter (300–700)
- **Tokens** centralizados em CSS variables (`css/global.css`)
- Bordas sutis, glassmorphism leve, sombras suaves e transições de 0.15–0.25s
- Sidebar responsiva que colapsa com animação e persiste o estado via `localStorage`

## Estrutura

```
├── index.html        # Painel (dashboard) — stat cards, tabela, quick links, status
├── analytics.html    # Métricas com gráfico SVG interativo (dados de exemplo)
├── table.html        # Listagem com toolbar, filtros, busca e tabela
├── activity.html     # Feed de atividades / timeline
├── settings.html     # Formulário de preferências (inputs, selects, toggles)
├── profile.html      # Conta do usuário (avatar, dados, senha)
├── login.html        # Autenticação (visual, sem backend)
├── css/
│   ├── global.css     # Reset, variáveis (design tokens), tipografia
│   ├── dashboard.css  # Sidebar, topbar e todos os componentes reutilizáveis
│   ├── analytics.css  # Estilos da página de analytics
│   ├── login.css      # Tela de login
│   └── profile.css    # Página de perfil
└── js/
    ├── sidebar.js     # Toggle e persistência da sidebar
    ├── analytics.js   # Gráfico e métricas (dados de exemplo)
    ├── login.js       # Validação de formulário (auth mock)
    └── profile.js     # Edição de perfil (localStorage)
```

## Componentes prontos

Stat cards · data table · pills de status · quick links · toolbar com busca e filtros · feed de atividade · formulários (input, select, textarea, toggle switch) · botões (primário, ghost, accent com glow orbital) · modal · sidebar com nav colapsável.

## Como rodar

Qualquer servidor estático serve. Por exemplo:

```bash
python -m http.server 3000
```

Depois acesse `http://localhost:3000`.

## Personalizando

1. Ajuste as cores e o raio/sombra em `css/global.css` (`:root`).
2. Troque a marca (`SyncBoard` + `.brand-mark`) na sidebar e no login.
3. Substitua os dados de exemplo em `js/analytics.js` e as linhas das tabelas pelo seu conteúdo real.
4. Conecte `js/login.js` e `js/profile.js` ao seu backend.
