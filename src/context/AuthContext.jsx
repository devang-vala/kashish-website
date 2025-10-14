"use client";
import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signOut,
} from "firebase/auth";
import { auth, provider, isSignInWithEmailLink } from "@/lib/firebaseClient";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  // Validate email on server before login/register
  async function checkEmail(email) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.message);
  }

  // OTP-based register/login
  async function sendOtp(email) {
    await checkEmail(email);
    const actionCodeSettings = {
      url: `${window.location.origin}/register`,
      handleCodeInApp: true,
    };
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
    alert("OTP link sent! Check your inbox and open the link on this device.");
  }

  // Verify OTP from email link
  async function verifyOtpLink() {
    if (!isSignInWithEmailLink(auth, window.location.href)) return false;
    let email = window.localStorage.getItem("emailForSignIn");
    if (!email) {
      // email = window.prompt("Please confirm your email for verification");
      // another looc tobe inserted here in furtue
    }
    await signInWithEmailLink(auth, email, window.location.href);
    window.localStorage.removeItem("emailForSignIn");
    alert("Email verified successfully!");
    return true;
  }

  // Google OAuth with whitelist
  async function googleLogin() {
    const result = await signInWithPopup(auth, provider);
    const email = result.user.email;
    try {
      await checkEmail(email);
    } catch (err) {
      alert(err.message);
      await signOut(auth);
    }
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, sendOtp, verifyOtpLink, googleLogin, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
