# TradeSport AI

Plataforma de previsões inteligentes para trade esportivo com IA (Claude API), React + Vite, Firebase Hosting, Firestore e Auth.

---

## Stack

- **React 18 + Vite** — frontend
- **Firebase Hosting** — deploy
- **Firebase Auth** — login (Google + Email)
- **Firebase Firestore** — histórico de previsões por usuário
- **Claude API (Anthropic)** — geração de análises com IA

---

## Setup local

### 1. Clone o repositório

```bash
git clone https://github.com/ErianeAds/TRADESPORT.git
cd TRADESPORT
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Copie o arquivo de exemplo e preencha com suas credenciais:

```bash
cp .env.example .env
```

Abra `.env` e preencha:

```
VITE_FIREBASE_API_KEY=sua_chave
VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_projeto_id
VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

> Encontre esses valores em: **Firebase Console → Configurações do projeto → Seus apps → SDK Config**

### 4. Rode localmente

```bash
npm run dev
```

Acesse em: `http://localhost:5173`

---

## Configurar Firebase

### Criar projeto

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um novo projeto
3. Adicione um app Web e copie as credenciais para o `.env`

### Ativar Authentication

1. Firebase Console → **Authentication → Sign-in method**
2. Ative **Google** e **Email/Senha**

### Ativar Firestore

1. Firebase Console → **Firestore Database → Criar banco de dados**
2. Escolha modo **Produção**
3. Selecione a região `us-east1` (ou mais próxima)

### Aplicar regras de segurança

```bash
firebase deploy --only firestore:rules
```

---

## Deploy no Firebase Hosting

### 1. Instale o Firebase CLI (uma vez)

```bash
npm install -g firebase-tools
```

### 2. Login

```bash
firebase login
```

### 3. Inicialize (apenas na primeira vez)

```bash
firebase init hosting
```

- Selecione seu projeto existente
- Public directory: `dist`
- Single-page app: **Yes**
- Não sobrescreva `index.html`

### 4. Build + Deploy

```bash
npm run deploy
```

Ou separadamente:

```bash
npm run build
firebase deploy
```

---

## Configurar Claude API

A Claude API é chamada diretamente do frontend (Motor IA).

> **Atenção:** Para produção, mova a chamada à API para um Firebase Cloud Function ou backend próprio para proteger a chave.

A API está configurada em `src/services/claude.js` e usa o endpoint `/v1/messages` com o modelo `claude-sonnet-4-20250514`.

---

## Estrutura do projeto

```
src/
  components/
    Layout.jsx          # Header + navegação principal
    Layout.module.css
  context/
    AuthContext.jsx     # Gerenciamento de autenticação global
  pages/
    Login.jsx           # Login Google + Email
    Dashboard.jsx       # Jogos do dia com previsões
    MatchDetail.jsx     # Detalhes: H2H, stats, odds, previsões
    AIEngine.jsx        # Motor de IA (Claude API)
    History.jsx         # Histórico com Firestore
  services/
    firebase.js         # Inicialização Firebase
    firestore.js        # CRUD de análises
    claude.js           # Integração Claude API
  main.jsx
  App.jsx
  index.css
firebase.json
firestore.rules
.env.example
```

---

## Funcionalidades

- Login com Google ou Email/Senha
- Dashboard com jogos do dia, múltiplos mercados e confiança
- Detalhes do jogo: previsões, estatísticas, H2H, odds comparativas
- Motor IA: análise real via Claude com picks por mercado
- Histórico: salvo no Firestore por usuário, com filtros e gráficos
- Marcar resultado como acerto/erro
- Design responsivo (desktop e mobile)
