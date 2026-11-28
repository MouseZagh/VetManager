# VetManager

Sistema web educacional de gerenciamento de clínica veterinária, desenvolvido para praticar desenvolvimento Full Stack com JavaScript, React, Node.js, Express, PostgreSQL e MySQL. O projeto evoluiu de uma interface HTML/CSS para uma aplicação integrada com API REST, autenticação, controle de acesso e testes automatizados.

## Objetivo

Consolidar conhecimentos de engenharia de software, arquitetura em camadas, modelagem relacional, comunicação HTTP, segurança de aplicações web e versionamento com Git e GitHub. É um projeto de portfólio e aprendizado, não um sistema clínico certificado ou pronto para dados reais.

## Funcionalidades

- Dashboard com indicadores de animais e tutores.
- Cadastro, consulta, edição e exclusão de animais e tutores vinculados.
- Login, logout, sessões persistidas no banco selecionado e permissões por perfil (administrador, veterinário e recepcionista).
- API REST com documentação OpenAPI/Swagger.
- Validação de dados, consultas SQL parametrizadas, hash de senhas com scrypt, cookies HttpOnly e limitação de tentativas de login.
- Testes unitários, de componentes, integração e ponta a ponta; workflow GitHub Actions.

Veterinários, atendimentos e prontuários possuem modelagem SQL, mas não módulos completos de interface/API. Recuperação de senha, MFA e auditoria são melhorias futuras.

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Interface | HTML, CSS, JavaScript, React, Bootstrap, Vite |
| Servidor | Node.js, Express |
| Banco | PostgreSQL (pg) ou MySQL (mysql2) |
| API | HTTP, JSON, Fetch, OpenAPI, Swagger |
| Segurança | scrypt, sessões, RBAC, Helmet, rate limiting |
| Testes | Node Test, Vitest, Supertest, React Testing Library, Playwright |
| Versionamento e entrega | Git, GitHub Actions, Docker |

## Arquitetura

```mermaid
flowchart TD
 A[React e Bootstrap] -->|HTTP e JSON| B[Express: rotas e middlewares]
 B --> C[Controllers]
 C --> D[Services]
 D --> E[Repositories]
 E -->|SQL parametrizado| F[(PostgreSQL ou MySQL)]
```

```text
backend/          Servidor, rotas, controllers, services e repositories
frontend/react/   Interface React principal
frontend/         Exemplos históricos HTML/CSS/JS
database/        Migrations, seeds e exemplos SQL
tests/           Testes automatizados
docs/            Documentação e histórico de aprendizado
.github/         Workflow de integração contínua
```

## Executar localmente

Pré-requisitos: Node.js 22.12+, npm e **um** servidor de banco: MySQL 8.4 (ou MySQL 8.0.16+) ou PostgreSQL 16. MySQL Workbench/pgAdmin são ferramentas gráficas opcionais; não substituem o servidor.

### 1. Escolha o banco

| Banco | Scripts, em ordem | Configuração |
| --- | --- | --- |
| MySQL | `database/mysql/migrations/001_initial.sql`, `002_auth.sql` na mesma pasta | `.env.mysql.example` |
| PostgreSQL | `database/migrations/001_initial.sql`, `002_auth.sql` na mesma pasta | `.env.example` |

No MySQL Workbench, conecte ao servidor local e execute:

```sql
CREATE DATABASE vetmanager CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_cs;
USE vetmanager;
```

Abra cada migration MySQL e execute no schema `vetmanager` (confirme o schema ativo). No PostgreSQL, crie `vetmanager` e abra o Query Tool conectado a ele. Execute as migrations correspondentes uma única vez. Seeds opcionais: `database/mysql/seeds/001_demo.sql` ou `database/seeds/001_demo.sql`. Não execute scripts de um banco no outro. Se já aplicou as migrations PostgreSQL da v1.1, não repita.

### 2. Configure o ambiente

Abra a raiz do projeto (contém package.json) no VS Code. No PowerShell, para MySQL:

```powershell
Copy-Item .env.mysql.example .env
```

Para PostgreSQL, use `Copy-Item .env.example .env` em vez disso. Se já existe `.env`, edite-o sem sobrescrever suas credenciais. Exemplo MySQL:

```ini
DB_DRIVER=mysql
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD="SUA_SENHA"
DB_NAME=vetmanager
```

Para PostgreSQL, use `DB_DRIVER=postgres`, porta 5432 e usuário postgres. Prefira um usuário dedicado com privilégios limitados. Nunca publique o `.env`. A troca de driver não transfere registros; cada banco tem seus próprios usuários e dados.

### 3. Instale as dependências

```bash
npm install
```

Versione o package-lock.json gerado, nunca node_modules ou .env.

### 4. Crie o primeiro administrador

 No PowerShell, use uma senha própria de 12 a 128 caracteres:

```powershell
$env:NEW_USER_PASSWORD = Read-Host 'Senha do administrador' -MaskInput
npm run user:create -- admin@example.invalid admin
Remove-Item Env:NEW_USER_PASSWORD
```

`-MaskInput` requer PowerShell 7. Em outro shell, defina a variável temporariamente sem gravar a senha no repositório. Para outros perfis, use `vet` ou `recepcao` e e-mails distintos.

### 5. Execute a aplicação

Em dois terminais, execute `npm start` e `npm run dev:react`. Acesse http://127.0.0.1:5173 e faça login.

Para executar a interface compilada em um único servidor, encerre os servidores, rode `npm run build:react` e `npm start`, e abra http://127.0.0.1:3000. O Vite é necessário apenas para desenvolvimento e build.

## API REST

Swagger: http://127.0.0.1:3000/api/docs/ . Especificação: [OpenAPI](docs/openapi.json).

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| GET | /api/health | Estado do processo |
| POST | /api/auth/login | Iniciar sessão |
| GET | /api/auth/me | Identidade autenticada |
| POST | /api/auth/logout | Encerrar sessão |
| GET, POST | /api/tutores | Listar e cadastrar |
| GET, PUT, DELETE | /api/tutores/:id | Consultar, editar e excluir |
| GET, POST | /api/animais | Listar e cadastrar |
| GET, PUT, DELETE | /api/animais/:id | Consultar, editar e excluir |

No Postman, envie POST para `/api/auth/login` com JSON contendo `email` e `password`, cabeçalhos `Content-Type: application/json` e `X-VetManager: 1`. O servidor retorna um cookie de sessão. Mantenha o cookie no Cookie Jar e envie `X-VetManager: 1` nas operações de escrita. Cadastre primeiro um tutor com `nome` e `cpf` fictício de 11 dígitos; depois envie POST `/api/animais` com `nome`, `especie` (ex.: Cachorro), `raca` e `id_tutor` retornado pelo cadastro do tutor. GET consulta, PUT substitui campos editáveis, DELETE exclui. Respostas típicas: 200, 201, 204, 400, 401, 403, 404 e 409.

## Testes

Crie um banco separado `vetmanager_test`, aplique ambas migrations e configure DB_NAME para ele. Para E2E, crie o usuário `e2e@example.invalid` com perfil admin e senha exclusivamente de teste `test-password-123`. Use as migrations do driver escolhido e configure DB_DRIVER, DB_PORT, DB_USER e DB_PASSWORD de acordo com ele. Nunca rode testes destrutivos no banco principal.

```bash
npm test
npm run test:security
npm run test:react
npm run build:react
npm run test:api
npm run test:db
npx playwright install chromium
npm run test:e2e:react
```

Encerre os servidores locais antes do Playwright. O workflow em `.github/workflows/tests.yml` prepara PostgreSQL e MySQL em jobs separados e executa as suítes em pushes e pull requests. A presença do workflow não significa que os testes já passaram no GitHub.

## Hospedagem

O Dockerfile compila o React e executa o Express como usuário não root, na porta 3000. O banco deve ser fornecido separadamente. Consulte [guia de deploy](docs/parte-12.md). Use HTTPS, credenciais privadas e dados fictícios; não publique uma instância com acesso administrativo aberto.

## Documentação e aprendizado

- [Node.js e HTTP](docs/parte-05.md)
- [Express e API REST](docs/parte-06.md)
- [PostgreSQL](docs/parte-07.md)
- [Integração com banco](docs/parte-08.md)
- [React](docs/parte-09.md)
- [Integração React/API](docs/parte-10.md)
- [Autenticação e segurança](docs/parte-11.md)
- [Deploy e GitHub](docs/parte-12.md)

## Código e portabilidade

Consulte [guia de arquitetura e bancos](docs/parte-13.md) para entender o adapter, a factory de repositories e as diferenças SQL. Os documentos das etapas anteriores descrevem versões históricas.

## Status

Versão 1.2.0 — entrega educacional. Testes nativos e sintaxe verificados; build, integração real com ambos os bancos, navegador e Docker ainda precisam ser validados no ambiente de destino. Não há URL pública configurada. Os exemplos históricos não representam a interface atual.
