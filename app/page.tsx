"use client";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [issue, setIssue] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await fetch("https://bymellow.app.n8n.cloud/webhook/appointment-booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          issue,
          requested_time: time,
          api_key: "1f2d47ca-7019-43b5-bd62-07d460e0ab16"
        }),
      });

      const data = await res.json();
      console.log(data);
      alert("Termin gesendet");
    } catch (err) {
      console.error(err);
      alert("Fehler");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-zinc-900 p-8 rounded-xl w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold">Booking</h1>

        <input
          className="w-full p-2 rounded bg-zinc-800"
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full p-2 rounded bg-zinc-800"
          placeholder="Service"
          onChange={(e) => setIssue(e.target.value)}
        />

        <input
          className="w-full p-2 rounded bg-zinc-800"
          type="datetime-local"
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          className="w-full bg-white text-black p-2 rounded"
          onClick={handleSubmit}
        >
          Termin buchen
        </button>
      </div>
    </div>
  );
}