import { Server } from 'ws';
import { Server as HttpServer } from 'http';
import Message from './models/Message';
import  Notification from './models/Notification';

export const createWebSocketServer = (server: HttpServer) => {
  const wss = new Server({ server });

  wss.on('connection', (ws, req) => {
    const room = new URLSearchParams(req.url?.split('?')[1]).get('room');
    if (!room) {
      console.error('No room specified, closing connection');
      return ws.close();
    }

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        console.log('Received message:', message);

        // Validate message
        if (!message.content || !message.userId) {
          console.error('Invalid message format:', message);
          return;
        }

        // Save message to MongoDB
        const savedMessage = await Message.create({
          content: message.content,
          candidate: room.split(':')[1],
          user: message.userId,
          tags: message.tags || [],
        });

        // Broadcast message
        const broadcastMessage = {
          _id: savedMessage._id,
          content: message.content,
          tags: message.tags || [],
          createdAt: savedMessage.createdAt,
          userId: message.userId,
        };
        wss.clients.forEach(client => {
          if (client.readyState === WebSocket.OPEN && client.room === room) {
            client.send(JSON.stringify(broadcastMessage));
          }
        });

        // Create notifications for tagged users
        if (message.tags && message.tags.length > 0) {
          for (const userId of message.tags) {
            await Notification.create({
              user: userId,
              message: message.content,
              candidate: room.split(':')[1],
              read: false,
            });
          }
        }
      } catch (error: any) {
        console.error('WebSocket message error:', error.message);
      }
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    ws.room = room;
  });
};