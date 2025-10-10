# E-commerce Full-Stack com Next.js e React

## 📖 Sobre o Projeto

Este é um projeto de e-commerce completo, construído com uma arquitetura moderna usando Next.js e React. A plataforma permite que usuários naveguem por um catálogo de produtos, apliquem filtros, gerenciem um carrinho de compras e realizem autenticação.

O projeto foi desenvolvido com foco na separação de responsabilidades, utilizando Componentes de Servidor (RSC) para renderização e busca de dados no lado do servidor, e Componentes de Cliente para interatividade, garantindo uma experiência de usuário rápida e fluida.

### ✨ Funcionalidades Principais

- **Catálogo de Produtos**: Listagem de produtos com paginação e busca de dados no servidor.
- **Filtragem Avançada**: Filtros por nome e faixa de preço.
- **Autenticação de Usuários**: Modais para cadastro e login.
- **Carrinho de Compras**: Adicionar, remover e visualizar itens no carrinho, com estado gerenciado por Context API.
- **Painel de Administrador**:
  - Rota protegida (`/products`) para gerenciamento de produtos.
  - Operações de CRUD (Criar, Ler, Atualizar, Deletar) para produtos.
- **Notificações (Toasts)**: Feedback visual para ações do usuário (ex: login, adição ao carrinho, erros).

---

## 🚀 Tecnologias Utilizadas

A seguir estão as principais tecnologias e ferramentas usadas na construção deste projeto:

### Frontend
- **React 18**: Biblioteca principal para a construção da interface.
- **Next.js 14+ (App Router)**: Framework React com renderização no servidor (SSR), componentes de servidor (RSC) e Server Actions.
- **TypeScript**: Para tipagem estática e um desenvolvimento mais seguro.
- **Tailwind CSS**: Framework de estilização utilitária para um design rápido e responsivo.
- **Context API**: Para gerenciamento de estado global (Carrinho e Toasts).
- **React Hot Toast**: Para exibir notificações (toasts) de forma elegante.
- **Fetch API**: Para comunicação com o backend.

### Backend (API Externa)
- O frontend consome uma API RESTful externa para todas as operações de dados (produtos, usuários, autenticação, etc.).

### Ferramentas de Desenvolvimento
- **NPM**: Gerenciador de pacotes do Node.js.
- **ESLint**: Para garantir a qualidade e a padronização do código.

---

## 💻 Como Usar no seu PC

Siga as instruções abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas:
*   **Node.js** (versão 18.17 ou superior)
*   **NPM** ou **Yarn**
*   Um editor de código, como o **Visual Studio Code**.

### Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/franwanderley/e-commerce-client.git
    cd e-commerce
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    Crie um arquivo chamado `.env.local` na raiz do projeto e adicione a URL da sua API de backend. O arquivo `src/service/api.ts` espera por esta variável.

    ```env
    REACT_APP_API_URL=http://localhost:8080
    ```
    *Substitua `http://localhost:8080` pela URL real da sua API, caso seja diferente.*

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

5.  **Acesse a aplicação:**
    Abra seu navegador e acesse http://localhost:3000.
A aplicação estará rodando em modo de desenvolvimento, com recarregamento automático (hot-reloading) ao salvar alterações nos arquivos.

Ou acesse https://e-commerce-client-coral.vercel.app/ alguns login para testar: 
Admin alice12@yopmail.com, senha: 12345678
User kauan31@gmail.com, senha: 12345678
