# 💬 Chat Realtime App

A fullstack **Realtime Chat Application** built with:

- ⚡ **Next.js 14** — Frontend (App Router)
- 🟩 **Node.js & Express** — Backend API & Socket Server
- 🧠 **MySQL** — Database
- 🌐 **Socket.io** — Real-time communication
- 🎨 **Tailwind CSS** — Modern & responsive UI

---

## 📂 Project Structure

chat-realtime-app/
│
├── frontend/ # Next.js 14 App (client)
│ ├── app/ # Next.js app router pages & components
│ ├── components/ # Reusable UI components
│ ├── public/ # Static assets
│ ├── styles/ # Global styles (Tailwind)
│ └── package.json
│
├── backend/ # Node.js + Express + Socket.io server
│ ├── src/
│ │ ├── server.js # Main backend server
│ │ ├── db.js # MySQL connection
│ │ └── routes/ # API routes
│ └── package.json
│
└── README.md


---

## 🚀 Getting Started

### 1. Clone Repository

git clone https://github.com/USERNAME/chat-realtime-app.git
cd chat-realtime-app


---

### 2. Backend Setup

cd backend
npm install


Buat file `.env` di dalam folder `backend`:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=chat_realtime


Jalankan server:

npm start


👉 Backend akan berjalan di: [http://localhost:5000](http://localhost:5000)

---

### 3. Frontend Setup

cd ../frontend
npm install


Jalankan mode development:

npm run dev


👉 Frontend akan berjalan di: [http://localhost:3000](http://localhost:3000)

---

## 🧱 Database Setup (MySQL)

1. Buat database:

CREATE DATABASE chat_realtime;
USE chat_realtime;


2. Buat tabel `messages`:

CREATE TABLE messages (
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(50) NOT NULL,
message TEXT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


(Opsional: Buat tabel `users` untuk login/register jika diperlukan)

---

## 🧠 Features

- ✅ Realtime messaging using **Socket.io**
- 👥 Multiple users chatting simultaneously
- 🗃️ Messages stored in **MySQL**
- 📱 Responsive UI with Tailwind CSS
- 🧼 Clean project structure

---

## 🧰 Tech Stack

| Layer      | Technology                  |
|-----------|------------------------------|
| Frontend  | Next.js 14, Tailwind CSS     |
| Backend   | Node.js, Express, Socket.io  |
| Database  | MySQL                        |
| Realtime  | Socket.io                    |

---

## 📝 Scripts

### Backend

| Command         | Description                   |
|----------------|--------------------------------|
| `npm start`    | Start backend server           |
| `npm run dev`  | Start backend with nodemon     |

### Frontend

| Command         | Description                        |
|----------------|-------------------------------------|
| `npm run dev`  | Start Next.js development server    |
| `npm run build`| Build for production                |
| `npm start`    | Run production server               |

---

## 🐛 Troubleshooting

- ❌ **Port already in use** → Pastikan tidak ada proses lain di port 5000 / 3000  
- ❌ **Socket.io not connecting** → Periksa URL `io("http://localhost:5000")` dan backend aktif  
- ❌ **MySQL connection error** → Cek file `.env` dan pastikan MySQL berjalan

---

## 🌐 Deployment

- **Frontend** → Vercel / Netlify  
- **Backend** → Render / Railway / VPS  
- **Database** → PlanetScale / Railway MySQL / Local

---

## 👨‍💻 Author

**Ricky Arianto**  
📎 [GitHub](https://github.com/ricky-arianto)

---

## 📄 License

This project is licensed under the **MIT License**.
