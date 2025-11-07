"use client"
import { useAuth } from "@/context/AuthContext"
import { useEffect, useState } from "react"
import { log } from "three"

export default function GamePreRegister() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [full, setFull] = useState(false)

  useEffect(() => {
    if (!user) return
    // fetch registration status
    const checkStatus = async () => {
      const res = await fetch(`/api/game-pre-register?uid=${user.uid}`)
      const data = await res.json()
      setRegistered(data.registered)
      setFull(data.full)
    }
    checkStatus()
  }, [user])

  const handleRegister = async () => {
  if (!user) return alert("Please log in first.");
  setLoading(true);

  try {
    const res = await fetch("/api/game-pre-register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: user.uid }),
    });

    const data = await res.json();
    console.log("Register Response:", data);

    if (data.success) {
      setRegistered(true);
      alert("Successfully registered for the game!");
    } else if (data.full) {
      alert("Registration is full for your category (50/50 limit reached).");
    } else {
      alert(data.message || "Failed to register.");
    }
  } catch (err) {
    console.error(err);
    alert("Error: " + err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-3">Match the Face</h1>
      <p className="text-gray-600 mb-6 max-w-md text-center">
        A fun mystery pairing game! Upload your photo after registration and see who you get matched with later!
      </p>
      <button
        className={`px-5 py-2 rounded-lg text-white font-semibold ${registered || full ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
        onClick={handleRegister}
        disabled={registered || full || loading}
      >
        {registered
          ? "You're already registered!"
          : full
          ? "Registrations Closed"
          : loading
          ? "Registering..."
          : "Pre-register Now"}
      </button>
    </div>
  )
}
