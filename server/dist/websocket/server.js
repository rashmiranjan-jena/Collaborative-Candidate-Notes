"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initWebSocket = initWebSocket;
const ws_1 = require("ws");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const handlers_1 = require("./handlers");
function initWebSocket(wss) {
    const rooms = {};
    wss.on('connection', (ws, req) => {
        const urlParams = new URLSearchParams(req.url?.split('?')[1]);
        const room = urlParams.get('room');
        const token = urlParams.get('token');
        if (!room || !token) {
            ws.close();
            return;
        }
        try {
            jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        }
        catch (error) {
            ws.close();
            return;
        }
        if (!rooms[room])
            rooms[room] = new Set();
        rooms[room].add(ws);
        ws.on('message', async (data) => {
            const message = JSON.parse(data.toString());
            const savedMessage = await (0, handlers_1.handleMessage)(message, room);
            rooms[room]?.forEach(client => {
                if (client.readyState === ws_1.WebSocket.OPEN) {
                    client.send(JSON.stringify(savedMessage));
                }
            });
        });
        ws.on('close', () => {
            rooms[room]?.delete(ws);
            if (rooms[room]?.size === 0)
                delete rooms[room];
        });
    });
}
