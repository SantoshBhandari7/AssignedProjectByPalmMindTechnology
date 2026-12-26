# Real-Time Chat Frontend

React + TypeScript + Tailwind CSS frontend for a real-time chat application.

## Requirements

- Node.js (LTS recommended)
- The matching Express/MongoDB/Socket.IO backend running locally

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` and set the backend URL:

```env
VITE_API_URL=http://localhost:6001
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Expected backend API

- `POST /api/v1/auth/register` — expects `{ name, email, password }`
- `POST /api/v1/auth/login` — expects `{ email, password }`
- `GET /api/v1/chat/messages` — protected chat history endpoint (history is sent by Socket.IO in this frontend)
- `GET /api/v1/chat/stats` — protected; returns `{ totalUsers, totalMessages }`
- `GET /api/v1/users` — admin-only; returns an array of users
- `DELETE /api/v1/users/:id` — admin-only

The API helper accepts either a direct response or a response wrapped in `{ data: ... }`.
Authentication responses are expected to contain `{ token, user }`.

## Expected Socket.IO events

Client -> server:
- `chat:message` with a message string

Server -> client:
- `chat:history` with an array of message objects
- `chat:message` with the saved message object
- `user:join` with a user object containing `name`

Socket.IO connects to the server root (`http://localhost:6001`), not the REST API prefix. Socket authentication is sent as `socket.handshake.auth.token`.

## Important

This project uses `localStorage` for a simple learning/demo authentication flow. For production, prefer secure HttpOnly cookies and review token storage, validation, rate limiting, and authorization on the backend.

The backend must validate and save messages before broadcasting them. Never trust frontend role checks as security; enforce all permissions on the server.
