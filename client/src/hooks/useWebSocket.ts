// client/src/hooks/useWebSocket.ts
import { useState, useEffect } from "react";
import type { Message } from "../types/message";
import { WS_URL } from "../constants";
import { getToken } from "../utils/auth";

interface WebSocketHook {
  messages: Message[];
  sendMessage: (message: {
    content: string;
    tags: string[];
    userId: string;
  }) => void;
}

export function useWebSocket(room: string): WebSocketHook {
  const [messages, setMessages] = useState<Message[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    const websocket = new WebSocket(
      `${WS_URL}?room=${room}&token=${getToken()}`
    );
    websocket.onopen = () => console.log("WebSocket connected");
    websocket.onmessage = (event) => {
      const message = JSON.parse(event.data) as Message;
      setMessages((prev) => [...prev, message]);
    };
    websocket.onclose = () => console.log("WebSocket disconnected");
    setWs(websocket);

    return () => websocket.close();
  }, [room]);

  const sendMessage = (message: {
    content: string;
    tags: string[];
    userId: string;
  }) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  };

  return { messages, sendMessage };
}
