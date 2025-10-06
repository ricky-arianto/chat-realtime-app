import { Server } from "socket.io";
import { Message } from "./models/Message.js";

export const setupSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] }
  });

  io.on("connection", (socket) => {
    console.log("🟢 New client connected:", socket.id);

    socket.on("sendMessage", async (data) => {
      const msg = await Message.create(data);
      io.emit("receiveMessage", msg);
    });

    socket.on("disconnect", () => {
      console.log("🔴 Client disconnected:", socket.id);
    });
  });
};
