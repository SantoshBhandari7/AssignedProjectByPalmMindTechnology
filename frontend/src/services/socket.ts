import { io, type Socket } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_API_URL;

export const createSocket = (token: string): Socket =>
  io(SOCKET_URL, {
    auth: { token },
    // Keep the default transport negotiation unless your server requires websocket-only.
  });