import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';
import authRoutes from './src/routes/auth';
import candidateRoutes from './src/routes/candidates';
import notificationRoutes from './src/routes/notifications';
import usersRoutes from "./src/routes/users"
import { initWebSocket } from './src/websocket/server';
import { connectDB } from './src/config/db';
import dotenv from "dotenv";
dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/users', usersRoutes); 

connectDB();
initWebSocket(wss);

server.listen(process.env.PORT || 5000, () => console.log('Server running on port 5000'));