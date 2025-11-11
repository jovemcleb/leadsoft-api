# Lead Soft API

API REST desenvolvida em Node.js com Fastify para gerenciamento de usuários e comentários, com foco em recrutamento e avaliação de candidatos.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Executando o Projeto](#executando-o-projeto)
- [Endpoints da API](#endpoints-da-api)
- [Autenticação e Autorização](#autenticação-e-autorização)
- [Upload de Imagens](#upload-de-imagens)
- [Segurança (reCAPTCHA)](#segurança-recaptcha)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Scripts Disponíveis](#scripts-disponíveis)

---

## 🎯 Sobre o Projeto

A **Lead Soft API** é uma plataforma backend para gerenciamento de perfis de candidatos e sistema de comentários/avaliações. Desenvolvida seguindo princípios de **Clean Architecture** e **Domain-Driven Design (DDD)**, oferece:

- Cadastro e autenticação de usuários (candidatos e administradores)
- Sistema de comentários em perfis de candidatos
- Upload e processamento de fotos de perfil (1080x1080px)
- Proteção contra spam via reCAPTCHA v3
- Documentação interativa (Swagger/Scalar)
- Validação rigorosa de dados (CPF, email, etc.)

---

## 🚀 Tecnologias

### Core

- **[Node.js](https://nodejs.org/)** - Runtime JavaScript
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado do JavaScript
- **[Fastify](https://www.fastify.io/)** - Framework web de alta performance

### Banco de Dados

- **[RavenDB](https://ravendb.net/)** - Banco de dados NoSQL (document store)

### Autenticação & Segurança

- **[@fastify/jwt](https://github.com/fastify/fastify-jwt)** - Geração e validação de tokens JWT
- **[Argon2](https://github.com/ranisalt/node-argon2)** - Hashing seguro de senhas
- **[reCAPTCHA v3](https://www.google.com/recaptcha/)** - Proteção contra bots e spam

### Validação & Documentação

- **[Zod](https://zod.dev/)** - Schema validation com TypeScript
- **[@fastify/swagger](https://github.com/fastify/fastify-swagger)** - Documentação OpenAPI
- **[Scalar](https://github.com/scalar/scalar)** - Interface interativa da API

### Upload & Processamento

- **[@fastify/multipart](https://github.com/fastify/fastify-multipart)** - Upload de arquivos
- **[Sharp](https://sharp.pixelplumbing.com/)** - Processamento e otimização de imagens

### DevTools

- **[tsx](https://github.com/esbuild-kit/tsx)** - Execução de TypeScript (dev)
- **[pino-pretty](https://github.com/pinojs/pino-pretty)** - Logger formatado

---

## 🏗️ Arquitetura

O projeto segue os princípios de **Clean Architecture** com separação clara de responsabilidades:

```
src/
├── main/                    # Camada de infraestrutura (entrada da aplicação)
│   ├── app.ts              # Configuração do Fastify
│   ├── server.ts           # Inicialização do servidor
│   ├── config/             # Variáveis de ambiente
│   ├── plugins/            # Plugins Fastify (auth, DB, etc.)
│   └── routes/             # Definição de rotas HTTP
│
├── modules/                # Módulos de domínio (bounded contexts)
│   ├── users/             # Contexto de Usuários
│   │   ├── domain/        # Entidades, Value Objects, Portas
│   │   ├── application/   # Casos de uso (Use Cases)
│   │   ├── infrastructure/# Adapters (repositórios, DB)
│   │   └── presentation/  # Controllers, Schemas, Factories
│   │
│   └── comments/          # Contexto de Comentários
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── presentation/
│
└── shared/                # Código compartilhado
    ├── adapters/          # Adapters reutilizáveis (reCAPTCHA, imagens)
    ├── domain/            # Value Objects compartilhados
    ├── errors/            # Classes de erro customizadas
    └── interfaces/        # Contratos (IController, IResponse)
```

### Camadas (de fora para dentro)

1. **Presentation** (Controllers)

   - Recebe requisições HTTP
   - Valida dados de entrada (Zod schemas)
   - Delega para Use Cases
   - Formata respostas HTTP

2. **Application** (Use Cases)

   - Lógica de aplicação (orquestração)
   - Independente de frameworks
   - Coordena entidades de domínio

3. **Domain** (Entidades e Regras de Negócio)

   - Entidades (User, Comment)
   - Value Objects (Email, CPF, UniqueId)
   - Lógica de negócio pura

4. **Infrastructure** (Adapters)
   - Implementação de repositórios (RavenDB)
   - Comunicação com serviços externos
   - Persistência de dados

---

## ✨ Funcionalidades

### 👤 Gestão de Usuários

- [x] Cadastro de usuários (candidatos e administradores)
- [x] Autenticação via JWT (token válido por 1 dia)
- [x] Upload de foto de perfil (validação: 1080x1080px, máx. 5MB)
- [x] Listagem de usuários (filtro por role: candidate/admin)
- [x] Busca de usuário por ID
- [x] Atualização de perfil
- [x] Exclusão de usuário (soft delete de comentários relacionados)
- [x] Validação rigorosa de CPF e email

### 💬 Sistema de Comentários

- [x] Criação de comentários em perfis de candidatos
- [x] Listagem de comentários por usuário
- [x] Exclusão de comentários
- [x] Proteção: apenas comentários em perfis de candidatos
- [x] Preservação de histórico ao deletar usuário

### 🔒 Segurança

- [x] Autenticação JWT obrigatória em rotas protegidas
- [x] Autorização baseada em roles (candidate/admin)
- [x] reCAPTCHA v3 em cadastro, login e comentários
- [x] Hash de senha com Argon2 (resistente a GPU cracking)
- [x] Validação de score mínimo do reCAPTCHA (0.5)
- [x] Rate limiting via reCAPTCHA actions

### 📸 Processamento de Imagens

- [x] Redimensionamento automático (1080x1080px)
- [x] Conversão para JPEG progressivo (90% qualidade)
- [x] Validação de formato (JPEG, PNG, WebP)
- [x] Storage em RavenDB (attachments)
- [x] URL pública para acesso (`/users/:id/image`)

---

## 📦 Pré-requisitos

- **Node.js** >= 18.x
- **RavenDB** >= 6.x (rodando localmente ou remoto)
- **Yarn** ou npm
- Conta Google (para obter chaves do reCAPTCHA)

---

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd api
```

2. Instale as dependências:

```bash
yarn install
# ou
npm install
```

3. Configure as variáveis de ambiente (veja próxima seção).

---

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (use `.env.example` como base):

```env
NODE_ENV=development
RAVEN_DB_URL=http://localhost:8080
RAVEN_DB_DATABASE=LeadSoftDB
JWT_SECRET=your-super-secret-jwt-key-here
API_BASE_URL=http://localhost:3000

# reCAPTCHA v3 Configuration
PUBLIC_KEY_RECAPTCHA=your-site-key-here
SECRET_KEY_RECAPTCHA=your-secret-key-here
```

### 2. Configuração do RavenDB

**Opção A: Local (Docker)**

```bash
docker run -d -p 8080:8080 -p 38888:38888 \
  --name ravendb \
  ravendb/ravendb
```

Acesse: http://localhost:8080 e crie o banco `LeadSoftDB`.

**Opção B: RavenDB Cloud**

- Crie conta gratuita em [cloud.ravendb.net](https://cloud.ravendb.net/)
- Configure `RAVEN_DB_URL` com a URL fornecida

### 3. Configuração do reCAPTCHA v3

1. Acesse: https://www.google.com/recaptcha/admin
2. Clique em "+" para criar novo site
3. Configurações:
   - **Label**: Lead Soft API
   - **Tipo**: reCAPTCHA v3
   - **Domínios**: `localhost`, seu domínio de produção
4. Copie as chaves:
   - **Site Key** → `PUBLIC_KEY_RECAPTCHA` (usar no frontend)
   - **Secret Key** → `SECRET_KEY_RECAPTCHA` (usar no backend)

### 4. Seed do Administrador

Para criar um usuário admin inicial:

```bash
yarn seed
```

Credenciais padrão:

- Email: `admin@leadsoft.com`
- Senha: `admin123`

---

## 🚀 Executando o Projeto

### Modo Desenvolvimento

```bash
yarn dev
```

Servidor rodando em: http://localhost:3000

### Modo Produção

```bash
yarn build
yarn start
```

### Verificação de Tipos

```bash
yarn typecheck
```

---

## 📡 Endpoints da API

### Documentação Interativa

- **Swagger UI**: http://localhost:3000/docs
- **Scalar UI**: http://localhost:3000/reference

### Autenticação

| Método | Endpoint | Descrição          | Auth |
| ------ | -------- | ------------------ | ---- |
| POST   | `/login` | Autenticar usuário | ❌   |

**Body (login):**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "recaptchaToken": "token-do-cliente"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Usuários

| Método | Endpoint               | Descrição               | Auth | Role      |
| ------ | ---------------------- | ----------------------- | ---- | --------- |
| POST   | `/users`               | Cadastrar usuário       | ❌   | -         |
| GET    | `/users`               | Listar usuários         | ✅   | -         |
| GET    | `/users/:id`           | Buscar usuário          | ✅   | -         |
| PUT    | `/users/:id`           | Atualizar usuário       | ✅   | Own/Admin |
| DELETE | `/users/:id`           | Deletar usuário         | ✅   | Admin     |
| GET    | `/users/:userId/image` | Buscar imagem de perfil | ❌   | -         |

**Body (cadastro - multipart/form-data):**

```
name: "João Silva"
cpf: "529.982.247-25"
email: "joao@example.com"
password: "senha123"
birthdate: "1990-01-15"
description: "Desenvolvedor fullstack"
image: [file]
recaptchaToken: "token-do-cliente"
```

---

### Comentários

| Método | Endpoint                        | Descrição          | Auth         |
| ------ | ------------------------------- | ------------------ | ------------ |
| POST   | `/users/:targetUserId/comments` | Criar comentário   | ✅           |
| GET    | `/users/:targetUserId/comments` | Listar comentários | ✅           |
| DELETE | `/comments/:id`                 | Deletar comentário | ✅ (próprio) |

**Body (criar comentário):**

```json
{
  "content": "Excelente perfil!",
  "recaptchaToken": "token-do-cliente"
}
```

---

## 🔐 Autenticação e Autorização

### JWT Token

Após login bem-sucedido, inclua o token no header:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Roles

- **candidate**: Usuário padrão (pode comentar, editar próprio perfil)
- **admin**: Administrador (pode deletar usuários, gerenciar tudo)

### Rotas Protegidas

- ✅ **Autenticado**: Requer JWT válido
- 👤 **Own**: Apenas o próprio usuário
- 🛡️ **Admin**: Apenas administradores

---

## 📸 Upload de Imagens

### Validações

- **Dimensões**: Exatamente 1080x1080px
- **Tamanho máximo**: 5MB
- **Formatos aceitos**: JPEG, PNG, WebP
- **Saída**: JPEG progressivo (90% qualidade)

### Processamento Automático

1. Validação de dimensões e formato
2. Redimensionamento (cover fit)
3. Conversão para JPEG otimizado
4. Armazenamento em RavenDB (attachment)
5. URL gerada: `${API_BASE_URL}/users/:id/image`

### Exemplo (multipart/form-data)

```http
POST /users
Content-Type: multipart/form-data

name=João Silva
cpf=529.982.247-25
email=joao@example.com
password=senha123
birthdate=1990-01-15
description=Desenvolvedor
image=@profile.jpg
recaptchaToken=token-aqui
```

---

## 🛡️ Segurança (reCAPTCHA)

### Configuração

- **Versão**: reCAPTCHA v3 (score-based)
- **Score mínimo**: 0.5 (configurável em `RecaptchaAdapter.ts`)
- **Actions validadas**:
  - `register` (cadastro)
  - `login` (autenticação)
  - `comment` (comentários)

### Fluxo de Validação

1. Cliente executa: `grecaptcha.execute(siteKey, { action: 'register' })`
2. Cliente envia token no body da requisição
3. Backend valida com Google reCAPTCHA API
4. Verifica: `success === true` e `score >= 0.5` e `action === esperado`
5. Aceita ou rejeita requisição (403 Forbidden)

### Bypass em Testes

Para desabilitar reCAPTCHA em ambiente de testes:

```env
NODE_ENV=test
```

O adapter retorna automaticamente `{ success: true, score: 1 }`.

---

## 📂 Estrutura de Pastas

```
api/
├── src/
│   ├── main/
│   │   ├── app.ts                    # Configuração Fastify
│   │   ├── server.ts                 # Entry point
│   │   ├── config/
│   │   │   └── env.ts                # Variáveis de ambiente
│   │   ├── plugins/
│   │   │   ├── authenticate.ts       # Middleware JWT
│   │   │   ├── authorization.ts      # Middleware roles
│   │   │   └── raven.ts             # Conexão RavenDB
│   │   └── routes/
│   │       ├── index.ts             # Agregador de rotas
│   │       ├── users.ts             # Rotas de usuários
│   │       ├── comments.ts          # Rotas de comentários
│   │       └── images.ts            # Rota de imagens
│   │
│   ├── modules/
│   │   ├── users/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   └── User.ts          # Entidade User
│   │   │   │   ├── value-objects/
│   │   │   │   │   ├── Email.ts
│   │   │   │   │   └── CPF.ts
│   │   │   │   ├── ports/
│   │   │   │   │   └── UserRepository.ts
│   │   │   │   └── errors/
│   │   │   │
│   │   │   ├── application/
│   │   │   │   ├── CreateUserUseCase.ts
│   │   │   │   ├── LoginUseCase.ts
│   │   │   │   ├── GetUserByIdUseCase.ts
│   │   │   │   ├── UpdateUserUseCase.ts
│   │   │   │   └── DeleteUserUseCase.ts
│   │   │   │
│   │   │   ├── infrastructure/
│   │   │   │   ├── UserRepositoryAdapter.ts
│   │   │   │   └── dto/
│   │   │   │       └── UserDocument.ts
│   │   │   │
│   │   │   └── presentation/
│   │   │       ├── controllers/
│   │   │       │   ├── CreateUserController.ts
│   │   │       │   ├── LoginController.ts
│   │   │       │   ├── GetUserController.ts
│   │   │       │   └── ...
│   │   │       ├── factories/
│   │   │       │   └── makeCreateUserController.ts
│   │   │       └── schemas/
│   │   │           ├── createUserSchema.ts
│   │   │           └── loginSchema.ts
│   │   │
│   │   └── comments/
│   │       └── (estrutura similar)
│   │
│   ├── shared/
│   │   ├── adapters/
│   │   │   ├── RecaptchaAdapter.ts      # Validação reCAPTCHA
│   │   │   ├── ImageUploadAdapter.ts    # Processamento imagens
│   │   │   ├── routeAdapter.ts          # Adapter HTTP
│   │   │   └── imageRouteAdapter.ts
│   │   ├── domain/
│   │   │   └── UniqueId.ts              # Value Object UUID
│   │   ├── errors/
│   │   │   ├── BadRequest.ts
│   │   │   ├── NotFound.ts
│   │   │   └── UserAlreadyExists.ts
│   │   └── interfaces/
│   │       └── IController.ts           # Contrato Controller
│   │
│   └── seed-admin.ts                    # Script seed admin
│
├── .env.example                         # Template variáveis
├── package.json
├── tsconfig.json
└── README.md
```

---

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento (hot reload)
yarn dev

# Build para produção
yarn build

# Executar build
yarn start

# Verificar tipos TypeScript
yarn typecheck

# Criar usuário admin
yarn seed
```

---

## 🧪 Testando a API

### Opção 1: Swagger UI

Acesse http://localhost:3000/docs e teste diretamente no navegador.

### Opção 2: cURL

**Login:**

```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@leadsoft.com",
    "password": "admin123",
    "recaptchaToken": "token-gerado-no-cliente"
  }'
```

**Listar usuários (autenticado):**

```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer SEU_TOKEN_JWT"
```

### Opção 3: Postman/Insomnia

Importe a coleção OpenAPI disponível em http://localhost:3000/docs/json.

---
