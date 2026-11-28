# Parte 05 — Node.js

Execute `npm start` na raiz e abra http://127.0.0.1:3000. Não use Live Server nesta versão: o Node serve HTML e API na mesma origem. `npm run dev` reinicia o servidor ao editar código.

## API
Uma requisição HTTP contém método, URL, cabeçalhos e, quando necessário, corpo JSON. O servidor responde com status e corpo. `GET /api/animais` lista; `GET /api/animais/:id` consulta; `POST /api/animais` cria (201); `PUT /api/animais/:id` substitui dados (200); `DELETE /api/animais/:id` exclui (204). Erros: 400 dados inválidos, 404 inexistente, 405 método incompatível, 500 erro interno. `GET /api/health` verifica o servidor.

No Postman, use POST http://127.0.0.1:3000/api/animais, Body > raw > JSON: `{"nome":"Rex","especie":"Cachorro","tutor":"Carlos"}`. Copie o id retornado para testar GET, PUT e DELETE individuais. PUT exige nome, espécie e tutor. A interface usa fetch em frontend/services/api.mjs.

## Arquivos e conceitos
backend/server.mjs usa http.createServer, fs/promises, path, crypto e ES Modules. await aguarda uma Promise sem bloquear o event loop. A fila serializa operações para evitar perda de atualizações neste processo único. O JSON é criado no primeiro cadastro. Não é banco de dados nem solução de produção. Dados antigos do localStorage não são migrados automaticamente.

## Testes
`npm run test:api` usa node:test e assert, sem dependências externas, com servidor em porta aleatória e arquivos temporários. `npm install`, `npx playwright install chromium`, `npm run test:all` executam a suíte completa. Playwright usa arquivo de dados separado e um worker. GitHub Actions inclui os testes HTTP. Bootstrap via CDN requer internet.
