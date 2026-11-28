# Parte 08 — Express e PostgreSQL
1. Crie vetmanager e vetmanager_test no pgAdmin. Execute database/migrations/001_initial.sql uma vez em cada banco novo. Seed opcional apenas no banco de desenvolvimento.
2. Na raiz: npm install; copie .env.example para .env e informe sua senha. npm start.
3. Abra http://127.0.0.1:3000/tutores.html e cadastre tutor fictício. Em animais.html selecione o tutor. Swagger: /api/docs/.
4. POST /api/tutores recebe nome, cpf (11 dígitos), telefone e endereco opcionais. POST /api/animais recebe nome, especie, raca opcional e id_tutor numérico. GET lista, GET /:id consulta, PUT /:id substitui campos editáveis, DELETE /:id exclui. GET ?q= pesquisa nome (ou tutor para animais).
5. Router -> Controller -> Service -> Repository -> Pool -> PostgreSQL. O repository usa placeholders $1 etc. O banco garante FK e UNIQUE. Erros 23503 e 23505 retornam 409.
6. Testes: em PowerShell $env:DB_NAME='vetmanager_test'; npm run test:api. Para E2E use banco de testes vazio, sem seed ou atendimentos; os testes apagam animais e tutores desse banco. npx playwright install chromium; npm run test:e2e. Para SQL, use Query Tool de vetmanager_test e integrity.sql. npm test roda testes legados das funções puras do frontend. Remova a variável temporária com Remove-Item Env:DB_NAME.
7. Git: preserve .git, copie arquivos, npm install, versione package-lock.json, commit e PR. Nunca publique .env. CI usa PostgreSQL descartável.
Limites: sem migração automática de JSON, autenticação ou CRUD de veterinários/atendimentos. Campos clínicos adicionais do animal não são editados nesta versão. CPF apenas formato. Bootstrap local via npm, ícones CDN. Testes reais de banco e navegador pendentes.
