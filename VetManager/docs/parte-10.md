# Parte 10 — React e API REST

Use Node 22.12+ e PostgreSQL. Crie vetmanager e execute database/migrations/001_initial.sql uma única vez no banco. Copie .env.example para .env e configure a senha. Na raiz, npm install; em dois terminais, npm start e npm run dev:react. Abra http://127.0.0.1:5173. Cadastre um tutor antes de cadastrar um animal. Não use dados pessoais reais.

## Fluxo HTTP
O formulário controlado gera um objeto. ResourcePage chama animaisApi.create, que usa request em services/api.mjs. fetch envia POST /api/animais com Content-Type application/json e JSON.stringify. O proxy Vite encaminha /api para Express na porta 3000. Express interpreta req.body, valida no service e executa SQL parametrizado no repository. A resposta 201 contém JSON; o hook recarrega a lista. GET lista, PUT /:id substitui os campos editáveis, DELETE /:id retorna 204 sem corpo. PATCH não está implementado. 400 indica dados inválidos, 404 registro inexistente, 409 conflito. Use F12 > Network > Fetch/XHR para ver URL, método, payload e resposta. Swagger: http://127.0.0.1:3000/api/docs/.

## Organização
App define rotas visuais; ResourcePage renderiza formulários e tabelas; Dashboard mostra totais; useResource carrega listas, trata erro e cancela GET ao desmontar; api.mjs centraliza HTTP. Dados locais v0.8 não são migrados. O front-end HTML antigo continua disponível na porta 3000. O proxy de desenvolvimento evita CORS; produção exigirá configuração própria. API_TARGET pode ser definido no ambiente do Vite para mudar o destino.

## Testes
node --test tests/backend/react-api-client.test.mjs tests/backend/service.test.mjs executa seis testes sem dependências. npm run test:react usa fetch simulado; npm run build:react verifica compilação. Para testes reais use exclusivamente vetmanager_test com migration aplicada, DB_NAME=vetmanager_test e credenciais corretas. npm run test:api e npm run test:e2e; npm run test:all reúne suítes. Playwright anterior testa interface HTML; nova suíte testa React com PostgreSQL. npm run test:db usa variáveis PG* do psql. Nunca execute testes destrutivos no banco principal.

## Git
Crie branch feature/react-api, copie arquivos preservando .git, instale dependências, teste, git add ., git commit -m "feat: integrate React with REST API", git push -u origin feature/react-api. Abra PR e confira Actions. Versione package-lock.json, nunca .env ou node_modules.
