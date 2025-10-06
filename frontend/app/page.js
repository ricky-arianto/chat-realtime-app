"use client";
import ChatBox from "../components/ChatBox";

export default function Page() {
  return (
    <main className="flex flex-col items-center w-full h-full">
      <header className="w-full bg-slate-900 py-4 text-center shadow-md">
        <h1 className="text-2xl font-bold">💬 Realtime Chat App</h1>
      </header>
      <div className="flex-1 w-full max-w-2xl flex flex-col">
        <ChatBox />
      </div>
    </main>
  );
}
