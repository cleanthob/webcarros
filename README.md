# WebCarros

Plataforma web para divulgação e gerenciamento de anúncios de veículos, permitindo que usuários tenham acesso a uma vitrine de carros novos e usados e possam cadastrar seus próprios anúncios.

## 🚗 Sobre o projeto

O **WebCarros** é uma aplicação desenvolvida com React e TypeScript, com foco na criação de uma plataforma de anúncios automotivos.

O projeto contempla uma interface para visualização de veículos, autenticação de usuários e uma área administrativa para gerenciamento e cadastro de anúncios.

## ✨ Funcionalidades

- Vitrine de veículos anunciados.
- Busca de veículos por nome.
- Cadastro e autenticação de usuários.
- Controle de acesso às páginas privadas.
- Área administrativa para gerenciamento de anúncios.
- Formulário para cadastro de veículos.
- Upload e visualização de imagens dos veículos.
- Validação de formulários.
- Exibição de informações como modelo, ano, quilometragem, preço e localização.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| React 19 | Construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS 4 | Estilização |
| Firebase | Autenticação |
| Cloudinary | Hospedagem de imagens |
| React Router DOM | Gerenciamento de rotas |
| React Hook Form | Gerenciamento de formulários |
| Zod | Validação de dados |
| React Icons | Ícones |

## 📂 Estrutura do projeto

```text
webcarros/
├── public/
├── src/
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   │   ├── Car/
│   │   ├── Dashboard/
│   │   │   └── New/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Register/
│   │   └── NotFound/
│   ├── routes/
│   ├── services/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/cleanthob/webcarros.git
```

### 2. Entre na pasta do projeto

```bash
cd webcarros
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm run dev
```

A aplicação estará disponível no endereço informado pelo Vite, geralmente:

```text
http://localhost:5173
```

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Executa uma prévia da build |
| `npm run lint` | Executa a análise estática do código |

## 🎯 Objetivo

O projeto tem como objetivo aplicar conhecimentos de desenvolvimento front-end, organização de componentes, gerenciamento de rotas, autenticação de usuários, validação de formulários e integração com serviços externos.

---

**Desenvolvido por Cleantho Beltrão**

[GitHub](https://github.com/cleanthob) · [LinkedIn](https://www.linkedin.com/in/cleantho-beltrao/)
