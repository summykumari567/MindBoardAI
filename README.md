# MindBoardAI

AI-powered board game engine that plays board games against users using AI strategy, move prediction, and adaptive gameplay.

---

# Features

- AI-powered gameplay
- Tic Tac Toe engine
- Monte Carlo move selection
- React frontend
- Node.js backend
- Modern dark UI
- Scalable architecture
- Ready for multiplayer
- Ready for Electron desktop app

---

# Tech Stack

| Technology | Usage |
|---|---|
| React | Frontend |
| Tailwind CSS | UI Styling |
| Node.js | Backend |
| Express.js | API Server |
| JavaScript | Game Logic |
| Vite | Frontend Build Tool |

---

# Folder Structure

```plaintext
MindBoardAI/
│
├── backend/
│   ├── engine/
│   ├── ai/
│   │   └── monteCarlo.js
│   ├── games/
│   │   └── tictactoe.js
│   ├── api/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── games/
│   │   ├── ai/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── shared/
├── docs/
├── README.md
└── package.json
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/summykumari567/MindBoardAI.git
```

---

## 2. Open Project

```bash
cd MindBoardAI
```

---

# Backend Setup

## Install Backend Dependencies

```bash
cd backend
npm install
```

---

## Run Backend Server

```bash
node server.js
```

Backend runs on:

```plaintext
http://localhost:5000
```

---

# Frontend Setup

## Open Frontend Folder

```bash
cd frontend
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Frontend

```bash
npm run dev
```

Frontend runs on:

```plaintext
http://localhost:5173
```

---

# API Endpoint

## AI Move Endpoint

### POST `/ai-move`

### Request Body

```json
{
  "board": [
    "X",
    null,
    null,
    null,
    "O",
    null,
    null,
    null,
    null
  ]
}
```

---

### Response

```json
{
  "success": true,
  "move": 2,
  "explanation": "AI selected the best strategic position."
}
```

---

# Current Game

## Tic Tac Toe

- Player = X
- AI = O

---

# Future Roadmap

- Chess Engine
- Connect 4
- Multiplayer
- Real Monte Carlo Tree Search
- AI Difficulty Levels
- Voice Assistant
- Move Explanations using LLM
- Electron Desktop Application
- Database Support
- Match History
- Tournament Mode

---

# Scripts

## Root

```bash
npm run frontend
npm run backend
```

---

# Development Commands

## Create Backend

```bash
mkdir backend
cd backend
npm init -y
npm install express cors
```

---

## Create Frontend

```bash
npm create vite@latest frontend -- --template react
```

---

# Screenshot

Add your project screenshots here later.

---

# Author

## Summy Kumari

GitHub:
https://github.com/summykumari567

---

# License

MIT License

---

# Contributing

Pull requests are welcome.

For major changes, please open an issue first to discuss what you would like to change.

---

# Project Vision

MindBoardAI aims to become a universal AI-powered board game platform capable of learning, adapting, and explaining strategies across multiple board games.
