"use client";
import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signOut,
  isSignInWithEmailLink,
  signInWithPopup,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, provider, db } from "@/lib/firebaseClient";

const CYBER_PINK = "#FF66CC";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// Cyber Loader Component
function CyberLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0414] via-[#190a1e] to-[#280c30]">
      <div className="relative">
        <div
          className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: `${CYBER_PINK} transparent transparent transparent` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-12 h-12 border-4 border-b-transparent rounded-full animate-spin"
            style={{
              borderColor: `transparent transparent ${CYBER_PINK} transparent`,
              animationDirection: 'reverse',
              animationDuration: '0.8s'
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUserDetailsDialog, setShowUserDetailsDialog] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const userData = userSnap.data();
          if (!userData.profileCompleted) {
            setShowUserDetailsDialog(true);
          }
        } else {
          // Create user if not found
          await setDoc(userRef, {
            email: currentUser.email,
            displayName: currentUser.displayName || "",
            createdAt: Date.now(),
            profileCompleted: false,
            attendance: { day1: false, day2: false },
          });
        }
      } else {
        setShowUserDetailsDialog(false);
      }

      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Helper — verify email before login/register
  async function checkEmail(email) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.message);
  }

  async function login(email, password) {
    await checkEmail(email);
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  }

  async function sendOtp(email) {
    await checkEmail(email);
    const actionCodeSettings = {
      url: `${window.location.origin}/login`,
      handleCodeInApp: true,
    };
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
    alert("An OTP link has been sent to your email.");
  }

  async function verifyOtpLink() {
    if (!isSignInWithEmailLink(auth, window.location.href)) return false;
    let email = window.localStorage.getItem("emailForSignIn");
    if (!email) email = window.prompt("Please confirm your email");
    await signInWithEmailLink(auth, email, window.location.href);
    window.localStorage.removeItem("emailForSignIn");
    alert("Email verified successfully.");
    return true;
  }

  async function googleLogin() {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const email = user.email;
      await checkEmail(email);

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          email,
          displayName: user.displayName || "",
          createdAt: Date.now(),
          registrationMethod: "google_oauth",
          emailVerified: true,
          attendance: { day1: false, day2: false },
        });
      } else {
        await setDoc(userRef, {
          email,
          displayName: user.displayName || "",
          registrationMethod: "google_oauth",
          emailVerified: true,
        }, { merge: true });
      }

      return user;
    } catch (err) {
      console.error(err);
      await signOut(auth);
    }
  }

  async function register(email, password, displayName) {
    await checkEmail(email);
    const result = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName && result.user) {
      await updateProfile(result.user, { displayName });
    }
    return result.user;
  }

  async function logout() {
    await signOut(auth);
  }

  function handleUserDetailsComplete() {
    setShowUserDetailsDialog(false);
  }

  // Generate & Mail Ticket
  async function generateAndMailTicket() {
    if (!user) return alert("Please log in first.");
    try {
      const res = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, email: user.email, sendMail: true }),
      });
      const data = await res.json();
      alert(data.message || "Ticket sent to your email!");
    } catch (err) {
      console.error("Error generating ticket:", err);
      alert("Failed to generate ticket.");
    }
  }

  // Download Ticket
  async function downloadTicket() {
    if (!user) return alert("Please log in first.");
    try {
      const res = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, email: user.email, sendMail: false }),
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "EventTicket.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error("Error downloading ticket:", err);
      alert("Failed to download ticket.");
    }
  }

  if (loading) return <CyberLoader />;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        showUserDetailsDialog,
        handleUserDetailsComplete,
        sendOtp,
        login,
        register,
        verifyOtpLink,
        googleLogin,
        logout,
        generateAndMailTicket,
        downloadTicket,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
