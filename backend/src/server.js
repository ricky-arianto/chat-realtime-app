// backend/server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

// Izinkan akses dari frontend (Next.js di port 3000)
app.use(cors({ origin: "http://localhost:3000", methods: ["GET", "POST"] }));

// Inisialisasi Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Event saat client connect
io.on("connection", (socket) => {
  console.log(`🔌 User connected: ${socket.id}`);

  // Terima pesan dari client
  socket.on("send_message", (data) => {
    console.log("📩 Pesan diterima:", data);
    // Broadcast ke semua client
    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// Jalankan server
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
