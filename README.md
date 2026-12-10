# Cyber Academy — plataforma EAD

Base inicial full-stack para a Cyber Academy, com Next.js App Router, TypeScript, MongoDB Atlas (NoSQL), autenticação por cookie HttpOnly e perfis de acesso.

## Requisitos

- Node.js 20.9 ou superior
- Git
- Conta MongoDB Atlas
- Conta GitHub
- Conta Vercel

## 1. Preparar o MongoDB Atlas

1. Entre em https://cloud.mongodb.com/
2. Crie um cluster (o plano gratuito M0 é suficiente para começar).
3. Em **Database Access**, crie um usuário de banco com senha forte.
4. Em **Network Access**, adicione o IP atual do seu computador. Para a Vercel, configure acesso de rede conforme a política de segurança do seu projeto; não deixe `0.0.0.0/0` permanentemente sem entender o risco.
5. Clique em **Connect > Drivers > Node.js** e copie a connection string.
6. Troque `<password>` pela senha do usuário de banco e configure o nome do banco `cyber_academy`.

## 2. Instalar no Windows 10 (sem Docker e sem WSL)

Instale Node.js LTS (20.9+; preferencialmente a versão LTS atual) e Git for Windows:
- https://nodejs.org/
- https://git-scm.com/download/win

Extraia o ZIP. Abra a pasta `cyber-academy` no VS Code. No terminal PowerShell:

```powershell
npm install
Copy-Item .env.example .env.local
```

Abra `.env.local` e preencha `MONGODB_URI`, `MONGODB_DB`, `AUTH_SECRET` e `APP_URL`. Gere um segredo forte:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Copie o resultado para `AUTH_SECRET`. Não compartilhe esse arquivo e nunca o envie ao GitHub.

## 3. Criar o primeiro administrador

Preencha `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` no `.env.local`. Use uma senha exclusiva e forte. Depois execute:

```powershell
npm run seed:admin
```

O script cria o administrador somente se o e-mail ainda não existir. Remova as variáveis `SEED_ADMIN_*` do ambiente depois da criação.

## 4. Executar localmente

```powershell
npm run dev
```

Acesse http://localhost:3000. Cadastre um aluno em **Criar conta** ou entre com o administrador criado pelo script. O painel `/admin` exige perfil `admin`; `/aluno` exige perfil `student`.

## 5. Publicar no GitHub

Crie um repositório vazio no GitHub chamado `cyber-academy`. No terminal, dentro da pasta do projeto:

```powershell
git init
git add .
git commit -m "feat: estrutura inicial Cyber Academy"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/cyber-academy.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário do GitHub.

## 6. Publicar na Vercel

1. Entre em https://vercel.com/ e escolha **Add New > Project**.
2. Importe o repositório `cyber-academy`.
3. Framework: Next.js (detecção automática).
4. Em **Environment Variables**, cadastre `MONGODB_URI`, `MONGODB_DB`, `AUTH_SECRET` e `APP_URL`.
5. Para `APP_URL`, use a URL atribuída pela Vercel, por exemplo `https://seu-projeto.vercel.app`.
6. Clique em **Deploy**.
7. Após o deploy, teste cadastro e login.

Sempre que fizer `git push` para `main`, a Vercel fará novo deploy.

## Segurança e limites desta versão

- Senhas são armazenadas com hash bcrypt; nunca em texto puro.
- Sessão em cookie HttpOnly, Secure em produção, SameSite=Lax.
- Rotas de API validam os dados e verificam o perfil no servidor.
- O cadastro público sempre cria perfil `student`; não existe seleção pública de administrador.
- Não coloque `MONGODB_URI`, `AUTH_SECRET` ou credenciais em variáveis `NEXT_PUBLIC_*`.
- Configure backups no Atlas, política de retenção, monitoramento e revisão de permissões antes de produção.
- Esta é a fundação funcional. Ainda não inclui checkout real, recorrência, envio de e-mail, armazenamento de vídeos/PDFs, emissão fiscal, antifraude ou conformidade acadêmica/regulatória. O gateway permanece desacoplado para escolha posterior.

## Coleções NoSQL utilizadas

`users`, `courses`, `enrollments`, `lessons`, `assessments`, `payments`, `audit_logs`. Os módulos seguintes ampliarão o modelo com secretaria, turmas, frequência, notas, certificados e suporte.

## Comandos úteis

```powershell
npm run dev
npm run lint
npm run build
```
