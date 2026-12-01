# Memories — Testes e Qualidade de Software

## 1. Sobre o projeto

O Memories é uma aplicação desenvolvida com a stack MERN (MongoDB, Express, React e Node.js), voltada à criação, visualização, atualização e exclusão de memórias e publicações.

Este repositório também contém testes automatizados e um pipeline de Integração Contínua (CI), configurado com GitHub Actions, para verificar a qualidade e o funcionamento do sistema.

## 2. Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- MongoDB
- Mongoose
- React
- Node.js Test Runner
- Supertest
- GitHub Actions

## 3. Instalação e configuração

### Pré-requisitos

- Node.js 20 ou superior
- npm
- Git
- MongoDB configurado para executar a aplicação completa

### Clonar o repositório

```bash
git clone https://github.com/GBMartinss/project_mern_memories.git
```

Entre na pasta do projeto:

```bash
cd project_mern_memories
```

### Instalar dependências do servidor

```bash
cd server
npm ci
```

### Configurar variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `server` e configure a conexão com o MongoDB:

```env
MONGODB_URI=sua_string_de_conexao_mongodb
```

Substitua o valor pelo endereço de conexão do seu banco de dados.

**Importante:** não compartilhe nem envie o arquivo `.env` ao GitHub.

## 4. Execução dos testes

Os testes automatizados estão organizados por categoria.

### Testes unitários

Verificam individualmente as regras de validação e o comportamento das funções.

```bash
npm run test:unit
```

### Testes de integração

Verificam a comunicação entre as rotas, controllers e validações da aplicação.

```bash
npm run test:integration
```

### Testes de sistema (E2E)

Verificam os principais fluxos da aplicação de ponta a ponta.

**Comando:** a definir após a implementação dos testes de sistema.

### Testes de regressão

Verificam se alterações no código afetam funcionalidades que já estavam funcionando.

**Comando:** a definir após a implementação dos testes de regressão.

## 5. Integração Contínua (CI)

O projeto utiliza GitHub Actions para executar automaticamente os testes configurados no workflow.

Arquivo de configuração:

```text
.github/workflows/tests.yml
```

O workflow é acionado por eventos de `push` e `pull_request` nas branches configuradas.

Atualmente, executa:

1. Checkout do código.
2. Configuração do Node.js.
3. Instalação das dependências.
4. Execução dos testes unitários.
5. Execução dos testes de integração.

Se algum teste falhar, o workflow sinaliza a falha da execução.

## 6. Estrutura dos testes

```text
server/
├── tests/
│   ├── postValidation.test.js
│   └── posts.integration.test.js
│
├── utils/
│   └── postValidation.js
│
└── controllers/
    └── posts.js
```

## 7. Equipe
Evelyn Karina
Maria Eduarda
Gabriel Martins
