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

  /**
   * Subscribe to Firebase authentication state.
   * Updates the user whenever authentication status changes.
   */
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Check if user profile is complete
        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          // Show dialog if profile is not completed
          if (!userData.profileCompleted) {
            setShowUserDetailsDialog(true);
          }
        }
      } else {
        setShowUserDetailsDialog(false);
      }
      
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  /**
   * Validate email from server before login/register.
   * Used for domain whitelisting or admin-only access control.
   */
  async function checkEmail(email) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.message);
  }

  /**
   * Standard email-password login.
   * Verifies if email is allowed before authenticating.
   */
  async function login(email, password) {
    await checkEmail(email);
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  }
  // i would have commented it but for now it works, i will recheck it once again but for now, just in case we want a login with password ya agar requiremnt chanage hui toh, we can quickly implement it. At final stage, the above code shall be removed -aayush

  /**
   * Sends an OTP link to user's email using Firebase email-link authentication.
   */
  async function sendOtp(email) {
    await checkEmail(email);
    const actionCodeSettings = {
      url: `${window.location.origin}/login`,
      handleCodeInApp: true,
    };
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
    alert("An OTP link has been sent to your email. Please check your inbox.");
  }

  /**
   * Verifies the email link when user clicks from inbox.
   */
  async function verifyOtpLink() {
    if (!isSignInWithEmailLink(auth, window.location.href)) return false;
    let email = window.localStorage.getItem("emailForSignIn");
    if (!email) {
      email = window.prompt("Please confirm your email for verification");
    }
    await signInWithEmailLink(auth, email, window.location.href);
    window.localStorage.removeItem("emailForSignIn");
    alert("Email verified successfully.");
    return true;
  }

  /**
   * Google OAuth login with whitelist enforcement.
   */
  async function googleLogin() {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const email = user.email;

      // Enforce whitelist/domain rules
      await checkEmail(email);

      // Ensure user document exists/updated in Firestore
      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) {
        await setDoc(userRef, {
          email: email,
          displayName: user.displayName || "",
          createdAt: Date.now(),
          registrationMethod: "google_oauth",
          emailVerified: true,
        });
      } else {
        // Keep fields fresh without overwriting createdAt
        await setDoc(
          userRef,
          {
            email: email,
            displayName: user.displayName || "",
            registrationMethod: "google_oauth",
            emailVerified: true,
          },
          { merge: true }
        );
      }

      return user;
    } catch (err) {
      if (err.message?.includes("Failed to fetch")) {
        console.warn("Ignoring transient fetch error after successful login.");
        return;
      }
      if (err.message == "Email not allowed.") {
        alert("Please use institute mail to log in")
      }
      else if (err.message == "Firebase: Error (auth/popup-closed-by-user).") {
        alert("Popup was closed. Login failed.")
      }
      console.error(err.message);
      await signOut(auth);
    }
  }

  /**
   * Register a new user with email and password (alternative method).
   * This is a direct registration without OTP - kept for flexibility.
   */
  async function register(email, password, displayName) {
    await checkEmail(email);
    const result = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update the user's display name
    if (displayName && result.user) {
      await updateProfile(result.user, {
        displayName: displayName
      });
    }
    
    return result.user;
  }

  /**
   * Logs out the currently authenticated user.
   */
  async function logout() {
    await signOut(auth);
  }

  /**
   * Handle completion of user details dialog
   */
  function handleUserDetailsComplete() {
    setShowUserDetailsDialog(false);
  }

  // Show cyber loader while checking authentication
  if (loading) {
    return <CyberLoader />;
  }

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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}