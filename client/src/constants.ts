// src/constants.ts

// REST API Base URL
export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// WebSocket Base URL
export const WS_URL =
  import.meta.env.VITE_WS_URL || "ws://localhost:5000";
