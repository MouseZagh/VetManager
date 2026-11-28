# Parte 09 — React
Vite serve frontend/react. main.jsx monta App no elemento root; BrowserRouter controla as rotas. App mantém a lista de animais em useState e sincroniza o armazenamento local com useEffect. StatCard recebe props. AnimalPage recebe lista e callback; os inputs são controlados por estado. map renderiza linhas com key; filter pesquisa e exclui. Não há integração com API nesta etapa; tutores é uma página provisória. O backend e a interface anterior permanecem intactos.

## Comandos
Na raiz: npm install; npm run dev:react; npm run test:react; npm run build:react. Testes React usam Vitest, jsdom e Testing Library. CI também executa build e testes React. Use dados fictícios. Na próxima etapa, substituir localStorage por fetch para /api/animais e /api/tutores, com proxy Vite e estados de carregamento/erro.
