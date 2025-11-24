# Tidal Conservatory – React + Bun

Aplicação frontend completa que simula um centro de comando marítimo focado em operações de resgate de recifes. O projeto foi construído com React 19 + TypeScript, Bun e Vite utilizando conceitos avançados como Redux Toolkit, React Query, i18n, modo claro/escuro e layout responsivo com sidebar retrátil.

## Principais recursos

- **Tema e idioma dinâmicos** graças ao `GlobalProvider` que usa `useReducer`, persistência em `localStorage` e integrações com `i18next`.
- **Gerenciamento de estado avançado** com Redux Toolkit e `useDispatch`, responsável pelas missões em tempo real e notas de campo.
- **React Query + Recharts** para buscar dados dinâmicos simulados e renderizar gráficos suaves no dashboard.
- **UI responsiva** com sidebar retrátil, múltiplas telas (Dashboard, Missões, Coleções e Laboratórios) e componentes reutilizáveis.
- **Testes unitários** com Vitest e Testing Library cobrindo reducer global, slice de missões e a tela de missões.
- **ESLint configurado** para TypeScript/React moderno.

## Como executar (Bun)

```bash
# instalar dependências
bun install

# ambiente de desenvolvimento
bun run dev

# lint
bun run lint

# testes unitários
bun run test

# build de produção
bun run build
```

## Executar com Docker

```bash
docker build -t tidal-conservatory .
docker run -p 4173:4173 tidal-conservatory
```

A aplicação ficará disponível em `http://localhost:4173`.

## Estrutura

- `src/components` – layout (sidebar, topbar) e componentes compartilhados.
- `src/pages` – telas independentes conectadas ao roteador.
- `src/state` – Redux Toolkit slice das missões e contexto global (tema/idioma/sidebar).
- `src/services` – mocks que simulam telemetria para o React Query.
- `src/data` – coleções estáticas usadas nas telas curatoriais.
- `src/i18n.ts` – configurações de idiomas (EN/PT-BR).

## Testes

Os testes utilizam Vitest + Testing Library (`bun run test`):

- `state/globalContext.test.ts` – garante que o reducer global altere tema/idioma corretamente.
- `state/missionsSlice.test.ts` – valida atualizações de status e notas via Redux.
- `pages/Missions.test.tsx` – renderiza a tela com providers completos e confere filtros/dispatch.

Sinta-se à vontade para adaptar dados, adicionar novas telas ou integrar APIs reais – a base está preparada para crescer mantendo organização, responsividade e boas práticas modernas de React.
