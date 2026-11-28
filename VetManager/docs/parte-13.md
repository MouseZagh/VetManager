# VetManager 1.2 — PostgreSQL e MySQL

## Fluxo do código

`frontend/react/src/services/api.mjs` envia HTTP/JSON. `backend/server.mjs` monta rotas Express; `middlewares/auth.mjs` valida sessão e função; `routes/animalRoutes.mjs` encaminha para `controllers/animalController.mjs`; `services/resourceService.mjs` valida dados; `repositories/index.mjs` escolhe a implementação de persistência. A interface HTTP permanece igual nos dois bancos.

`config/database.mjs` lê DB_DRIVER e cria o pool. `mysqlAdapter.mjs` adapta o resultado do mysql2 ao contrato `{rows,rowCount,insertId}` e converte parâmetros posicionais `$n` das consultas internas fixas de autenticação para `?`. Não é um tradutor SQL geral: não use para SQL arbitrário, literais contendo `$n` ou consultas fornecidas pelo usuário. Os repositories possuem SQL específico de cada banco. O MySQL usa insertId seguido de SELECT; PostgreSQL usa RETURNING. Ambos parametrizam valores. O middleware de erros traduz violações de unicidade e FK em HTTP 409.

## Modelagem

MySQL usa AUTO_INCREMENT, InnoDB, FKs explícitas, CHECK e DATETIME. A coluna gerada horario_ativo e o índice único substituem o índice parcial PostgreSQL para impedir dois atendimentos não cancelados no mesmo horário exato. Não detecta sobreposição de duração. Datas clínicas MySQL devem ser tratadas como UTC; sessões usam o relógio do próprio servidor para criar e comparar expiração. A API atual não implementa agenda. CPF é validado apenas quanto ao formato.

## Trocar o banco

Encerre o servidor, crie o schema de destino e execute suas migrations. Ajuste .env, crie o administrador no destino e reinicie. Não há sincronização ou migração automática de dados. Para transferir registros existentes, faça backup, exporte e importe respeitando FKs e IDs, valide contagens e relacionamentos; recrie sessões. Nunca copie tokens ativos para um ambiente de teste.

## Testes e segurança

`npm run test:api` inclui testes de integração e integridade; use somente vetmanager_test. `npm run test:db` executa a suíte de integridade isoladamente. O workflow prepara os dois bancos. Os testes do adapter usam um pool simulado, não substituem execução real. Os arquivos SQL históricos de testes PostgreSQL continuam disponíveis. O Dockerfile aceita os dois drivers via ambiente; NODE_ENV=production exige HTTPS para cookies. Não exponha portas de banco na internet.

## Publicação

Preserve .git ao atualizar um repositório existente. Execute npm install, teste os dois bancos, confira git status e publique README, código, migrations e package-lock.json. Nunca publique .env, node_modules ou dados reais. Exemplo de commit: feat: support MySQL and PostgreSQL. Não há deploy realizado.
