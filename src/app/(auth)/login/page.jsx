"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { sendOtp, verifyOtpLink, googleLogin, user } = useAuth();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) window.location.href = "/profile";
  }, [user]);

  useEffect(() => {
    verifyOtpLink();
  }, [verifyOtpLink]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendOtp(email);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <div className="p-6">
      <h1>Register via Email</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="College Email"
          required
        />
        <button type="submit">Send Verification Link</button>
      </form>
    </div>
    <div className="p-6">
      <button onClick={googleLogin}>Login with Google</button>
    </div>
    </div>
  );
}
