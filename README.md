# DeskFlow

API REST de Help Desk desenvolvida com Node.js e TypeScript para gerenciamento de chamados de suporte.

## Tecnologias

- Node.js
- TypeScript
- Fastify
- PostgreSQL
- Prisma ORM
- Zod
- JWT
- bcryptjs

## Funcionalidades

- Cadastro de usuários
- Login com autenticação JWT
- Criação de chamados
- Listagem de chamados
- Consulta individual de chamados
- Atualização do status dos chamados
- Atribuição de chamados a agentes
- Comentários nos chamados
- Histórico de alterações
- Controle de acesso por perfil

## Perfis

- CUSTOMER: cliente
- AGENT: agente de suporte
- ADMIN: administrador

## Como executar

Instale as dependências:

npm install

Configure as variáveis de ambiente no arquivo .env.

Execute as migrações:

npx prisma migrate dev

Inicie o servidor:

npm run dev

## Porta

http://localhost:3333