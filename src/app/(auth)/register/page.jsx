"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
  const { user, sendOtp, verifyOtpLink } = useAuth();
  const [email, setEmail] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) window.location.href = "/profile";
  }, [user]);

  // Handle when user opens the verification link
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
    <div className="p-6">
      <h1>Register via OTP</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="College Email"
          required
        />
        <button type="submit">Send OTP Link</button>
      </form>
    </div>
  );
}
