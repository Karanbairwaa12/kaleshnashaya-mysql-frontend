// src/api/socket.js
import { io } from "socket.io-client";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
console.log(BASE_URL)
const socket = io(BASE_URL, {
  withCredentials: true,   // send cookies (accessToken) during handshake
  autoConnect: false,      // connect manually after login/auth
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 10,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});

export default socket;
