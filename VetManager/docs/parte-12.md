# Parte 12 — Entrega e publicação

## GitHub

Extraia o ZIP e abra a pasta VetManager. Para um novo repositório, crie um repositório vazio no GitHub, sem README inicial, e execute na raiz:

```bash
git init -b main
git add .
git commit -m "feat: publish VetManager full stack project"
git remote add origin https://github.com/SEU_USUARIO/vetmanager.git
git push -u origin main
```

Se já existe repositório, preserve .git, copie os arquivos para ele, revise git status e faça commit/push. No GitHub Desktop, use Add Local Repository (ou Create Repository se ainda não houver .git), commit e Publish repository. Revise os arquivos antes de tornar público. Não publique .env, senhas, dados pessoais ou node_modules. Após npm install, inclua package-lock.json. Depois de validar Actions, crie a tag v1.1.0 e uma Release opcional.

## Deploy

GitHub armazena o código; GitHub Pages não executa Express nem PostgreSQL. Para hospedar, escolha um serviço compatível com Docker/Node e PostgreSQL. Crie o banco, aplique as migrations na ordem e configure DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME como segredos do serviço. O conector atual usa configuração de host/porta e não configura TLS explicitamente; se o provedor exigir TLS, configure a CA confiável e a validação de certificado no pool antes de conectar. Não desative a validação de certificado.

O Dockerfile usa Node 22, instala dependências, compila React e executa Express na porta 3000. Para build local: `docker build -t vetmanager:1.1 .`. Em produção, o cookie Secure exige HTTPS. Configure o proxy HTTPS do provedor e HOST=0.0.0.0; TRUST_PROXY=1 somente se houver exatamente um proxy confiável e acesso direto ao servidor estiver bloqueado. Crie o administrador via script em ambiente privado. Não use senha padrão nem divulgue credenciais. Verifique /api/health, login, CRUD, logout e logs. O endpoint health indica apenas que o processo responde, não verifica continuamente o banco.

O deploy não foi executado nesta entrega. Para portfólio, o repositório público e o README já permitem compartilhar o código sem contratar hospedagem. Revise CSP do Swagger, limites de requisição, backups, TLS, auditoria e dependências antes de qualquer uso real.
