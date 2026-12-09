
import { io } from "socket.io-client";

export const socket = io(
  import.meta.env.VITE_SOCKET_URL ||
  "https://pulseworks-backend-pvk7.onrender.com",
  {
    withCredentials: true,
    autoConnect: false
  }
);
