import { WebSocketServer, WebSocket } from "ws";
import jwt from "jsonwebtoken";
import { handleMessage } from "./handlers";
import { Message as MessageType } from "../types/message";

interface RoomMap {
  [key: string]: Set<WebSocket>;
}

export function initWebSocket(wss: WebSocketServer): void {
  const rooms: RoomMap = {};

  wss.on("connection", (ws, req) => {
    const urlParams = new URLSearchParams(req.url?.split("?")[1]);
    const room = urlParams.get("room");
    const token = urlParams.get("token");

    if (!room || !token) {
      ws.close();
      return;
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET!);
    } catch (error) {
      ws.close();
      return;
    }

    if (!rooms[room]) rooms[room] = new Set();
    rooms[room].add(ws);

    ws.on("message", async (data) => {
      const message = JSON.parse(data.toString()) as {
        content: string;
        tags: string[];
        sender: string;
      };
      const savedMessage = await handleMessage(message, room);
      rooms[room]?.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(savedMessage));
        }
      });
    });

    ws.on("close", () => {
      rooms[room]?.delete(ws);
      if (rooms[room]?.size === 0) delete rooms[room];
    });
  });
}
