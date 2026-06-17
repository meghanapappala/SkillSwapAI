# SkillSwap AI

SkillSwap AI is a full-stack portfolio project for peer-to-peer learning. Users list skills they can teach, skills they want to learn, find matching partners, send swap requests, chat, and use AI helpers for partner recommendations, roadmaps, beginner questions, and free resources.

## Features

- Register and login with JWT-ready backend auth
- Create and edit profiles with location, teach skills, learn skills, badges, rating, and availability
- Search users by skill or city
- Send, accept, reject, and complete swap requests
- Chat UI and Socket.IO backend event scaffold
- AI partner recommendations, learning roadmaps, chatbot answers, and resource suggestions
- Dark mode, notifications preferences, nearby-user preference, and responsive UI

## Tech Stack

- Frontend: React, React Router, Axios, Vite
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, Socket.IO
- AI: OpenAI API when `OPENAI_API_KEY` is configured, local fallback otherwise

## Run Client

```bash
cd client
npm install
npm run dev
```

## Run Server

```bash
cd server
npm install
npm run dev
```

Create `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/skillswap_ai
JWT_SECRET=replace_this_secret
OPENAI_API_KEY=
```

The React app includes demo data so it can be explored even before MongoDB is running.
