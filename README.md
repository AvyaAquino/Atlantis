# 🌊 Atlantis Water Park - Atividade V (ATVV) - Full Stack

Versão final do sistema, integrando o Front-end Web com um Back-end real e Banco de Dados.

## 📂 Estrutura
* **`atlantis-atv-v`**: Front-end (React + Vite).
* **`atlantis-server`**: Back-end (Node.js + Express + Prisma).

## 🎯 Objetivos
* Persistência de dados em Banco de Dados **SQLite**.
* Criação de uma API REST para CRUD de Clientes, Acomodações e Hospedagens.
* Cadastro de Dependentes com persistência relacional.
* Dashboard inicial com indicadores.

## 🛠️ Como Rodar (Passo a Passo)

Você precisará de **dois terminais** abertos.

**Passo 1: Iniciar o Back-end (Servidor)**
1.  Entre na pasta `atlantis-server`:
    ```bash
    cd atlantis-server
    ```
2.  Instale as dependências e inicie o banco:
    ```bash
    npm install
    npx prisma migrate dev --name init
    ```
3.  Rode o servidor:
    ```bash
    npx ts-node src/server.ts
    ```

**Passo 2: Iniciar o Front-end (React)**
1.  Em outro terminal, entre na pasta `atlantis-atv-v`:
    ```bash
    cd atlantis-atv-v
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Rode o projeto:
    ```bash
    npm run dev
    ```
4.  Acesse `http://localhost:5173`.