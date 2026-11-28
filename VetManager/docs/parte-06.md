# Express e API REST

Execute `npm install`, `npm start`. Abra http://127.0.0.1:3000 e http://127.0.0.1:3000/api/docs/.

Fluxo: router identifica método e caminho; controller interpreta req.params, req.query e req.body; service valida e aplica regras; repository lê e grava JSON; controller envia resposta. Middleware express.json interpreta JSON; errorHandler trata exceções. Express 5 encaminha rejeições de handlers async automaticamente.

No Swagger, abra POST /api/animais, clique Try it out, preencha JSON e Execute. Copie o ID da resposta 201; use GET, PUT e DELETE /api/animais/{id}. GET /api/animais?q=rex filtra por nome ou tutor. DELETE retorna 204 sem corpo. No Postman use os mesmos métodos, URL e Body raw JSON. Não há autenticação: use dados fictícios.

CORS é uma política de acesso do navegador, não autenticação. Front-end e API usam mesma origem; para desenvolvimento separado configure CORS_ORIGIN em .env (copie .env.example). Não publique .env.

Testes: npm test; npm run test:api (Node test + Supertest); npx playwright install chromium; npm run test:e2e; npm run test:all. Testes usam arquivos separados. GitHub Actions executa a suíte. Após npm install, versione package-lock.json e use npm ci na CI.

Git: crie feature/express-api, copie arquivos preservando .git, teste, commit, push e Pull Request. Após merge, tag v0.5.0.
