# AssignedProjectByPalmMindTechnology

#Real-time chat application
A real time chat application built using Nodejs, Expressjs, Mongodb, Typescripts, React, TailwindCss and Socket.io

## live demo
### frontend :https://assignedprojectbypalmmindtechnology-1.onrender.com/
### backend :https://assignedprojectbypalmmindtechnology.onrender.com/


#features
1.User register and login
2.jwt authentication 
3.role-based authentication
4.user crud operations
5.real time messaging using socket.io
6.real time user join notification
7.save chat history in mongodb
8.display total users and total messages

#Technology used
##backend 
-Nodejs
-Expressjs
-Typescript
-MongoDB
-Mongoose
-Socket.io
-Jwt
-bcryptjs

##frontend
-React.js
-TypeScript
-TailwindCSS
-Socket.io client

#Project setUp
## 1.Clone repository
git clone https://github.com/SantoshBhandari7/AssignedProjectByPalmMindTechnology.git

cd AssignedProjectByPalmMindTechnology
 ## backend setup
 cd backend
 npm install

 Create a .env file using .env.example.

Configure the following variables:

PORT=your_port_number
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000 or live link url
start backned:

npm run dev

##frontend setup
open another terminal:
cd frontend
npm install
Create a .env file:

VITE_API_URL=http://localhost:your_backned_port_number

Start frontend:

npm run dev

### Authentication

POST /api/auth/register
POST /api/auth/login

### Users

GET /api/users
PATCH /api/users/me
DELETE /api/users/:id

### Chat

GET /api/chat/messages
GET /api/chat/stats

## Socket.IO Events

### Client to Server
chat:message

### Server to Client
chat:message
chat:history
user:join

## Environment Variables

Never commit your actual .env files.

Use .env.example to show the required environment variables.

## Author

Santosh Bhandari

**Note: I used AI for the frontend because I had limited time to complete the task within 48 hours. However, I will continue working on the frontend manually until the interview day. I developed the backend manually from scratch.


