"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebaseClient";
import MixedFontText from "@/components/ui/MixedFontText";
import AuthBackground from "@/components/auth/AuthBackground";

import { Sparkles } from "lucide-react";
import { Stars } from "lucide-react";

// Centralized Color Definitions
const CYBER_PINK = "#FF66CCF2";   // Main Pink
const PURPLE_GLOW = "#C084FC";    // Accent Purple

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [checkLoading, setCheckLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && !user) router.push("/login");
    if (!loading) setIsLoading(false);
  }, [user, loading, router]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      const token = await user.getIdToken();
      const res = await fetch("/api/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProfile(data);
    };
    fetchProfile();
  }, [user]);

  useEffect(() => {
    const sendTicketIfNeeded = async () => {
      if (!user) return;
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, { ticketEmailed: false }, { merge: true });
      }

      const data = userSnap.data() || {};
      const ticketEmailed = data.ticketEmailed ?? false;

      if (!ticketEmailed) {
        try {
          const res = await fetch("/api/ticket", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: user.displayName || "Anonymous User",
              email: user.email,
              uid: user.uid,
              mode: "mail",
            }),
          });

          const result = await res.json();
          if (result.success) {
            await updateDoc(userRef, { ticketEmailed: true });
          }
        } catch (err) {
          console.error("Error sending ticket:", err);
        }
      }
    };
    sendTicketIfNeeded();
  }, [user]);


// load image of self and matched person
  const [gameImageMatch, setGameImageMatch] = useState({
  selfImage: null,
  matchedImage: null,
});
  useEffect(() => {
    if (!user) return;

    const fetchImages = async () => {
      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          const data = userSnap.data();
          setGameImageMatch({
            selfImage: data?.gameImageMatch?.selfImage || null,
            matchedImage: data?.gameImageMatch?.matchedImage || null,
          });
        }
      } catch (e) {
        console.error("Error loading game images:", e);
      }
    };

    fetchImages();
  }, [user]);


  const [isPreRegisteredForGame, setIsPreRegisteredForGame] = useState(false);
const [uploading, setUploading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

// Check registration status
useEffect(() => {
  if (!user) return;

  const checkRegistration = async () => {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists() && userSnap.data().preRegisteredForGame === true) {
      setIsPreRegisteredForGame(true);
    } else {
      setIsPreRegisteredForGame(false);
    }
  };

  checkRegistration();
}, [user]);

// Handle game photo upload
const handleUploadGamePhoto = async (file) => {
  try {
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userName", user.displayName.replaceAll(" ", "_")+"_"+user.uid );

    const res = await fetch("/api/upload-game-photo", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload failed");

    const imageUrl = data.url;
    const userRef = doc(db, "users", user.uid);

    await setDoc(
      userRef,
      {
        gameImageMatch: {
          selfImage: imageUrl,
          matchedImage: null,
        },
      },
      { merge: true }
    );

    alert("Photo uploaded successfully!");
  } catch (err) {
    console.error(err);
    alert("Upload failed: " + err.message);
  } finally {
    setUploading(false);
  }
};


  
  const handleGenerate = async (type) => {
    if (type === "download") {
      setDownloadLoading(true);
      setDownloadSuccess(false);
    }
    if (type === "download") {
      setDownloadLoading(true);
      setDownloadSuccess(false);
    }
    setCheckLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.displayName || user.name || "Anonymous User",
          email: user.email,
          uid: user.uid,
          mode: type,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Something went wrong");
      }

      if (type === "download") {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "ticket.pdf";
        a.click();
        window.URL.revokeObjectURL(url);
        setDownloadSuccess(true);
        setDownloadSuccess(true);
        setMessage("Ticket downloaded!");
        // Reset success state after 3 seconds
        setTimeout(() => setDownloadSuccess(false), 3000);
      } else if (type === "mail") {
        // Reset success state after 3 seconds
        setTimeout(() => setDownloadSuccess(false), 3000);
      } else if (type === "mail") {
        const data = await res.json();
        if (data.success) setMessage("Ticket emailed successfully!");
        else throw new Error(data.error || "Failed to send email");
      }
    } catch (err) {
      setMessage("X " + err.message);
      if (type === "download") {
        setDownloadSuccess(false);
      }
    } finally {
      if (type === "download") {
        setDownloadSuccess(false);
      }
    } finally {
      setCheckLoading(false);
      if (type === "download") {
        setDownloadLoading(false);
      }
      if (type === "download") {
        setDownloadLoading(false);
      }
    }
  };

  if (isLoading || loading || !profile) {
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
                animationDirection: "reverse",
                animationDuration: "0.8s",
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (profile.error) return <p className="p-6 text-red-500">{profile.error}</p>;
  if (profile.message) return <p className="p-6 text-yellow-500">{profile.message}</p>;

  const { name, email, gender, contact, events } = profile.user;
  const fallbackPhoto =
    gender?.toLowerCase() === "female"
      ? "https://res.cloudinary.com/dsh447lvk/image/upload/v1760970828/female_ihy16k.png"
      : "https://res.cloudinary.com/dsh447lvk/image/upload/v1760970828/male_luwoqd.png";

  const displayPhoto = user?.photoURL || fallbackPhoto;

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden py-12 sm:py-20 px-4 sm:px-6 md:px-8 text-white">
      {/* Background (using shared AuthBackground component) */}
      <div className="absolute inset-0 -z-10">
        <AuthBackground />
      </div>
  <div className="absolute top-12 left-4 sm:top-1/4 sm:left-1/4 w-56 h-56 sm:w-96 sm:h-96" style={{ backgroundColor: `${PURPLE_GLOW}1A`, borderRadius: "999px", filter: "blur(96px)" }}></div>
  <div className="absolute bottom-12 right-4 sm:bottom-1/4 sm:right-1/4 w-56 h-56 sm:w-96 sm:h-96" style={{ backgroundColor: `${CYBER_PINK}1A`, borderRadius: "999px", filter: "blur(96px)" }}></div>

      {/* Profile Card */}
  <div className="relative z-10 w-full max-w-3xl mx-auto my-8 sm:my-12 px-2 sm:px-0">
        <button
          onClick={() => router.push("/")}
          className="mb-6 flex items-center gap-2"
          style={{ color: CYBER_PINK, fontFamily: "var(--font-myfont)" }}
        >
          <svg
            className="w-5 h-5"
            style={{ transition: "transform 0.3s" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="uppercase tracking-wide text-sm">Back to Home</span>
        </button>

  <div className="backdrop-blur-sm p-6 sm:p-8 rounded-lg" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)", border: `1px solid ${PURPLE_GLOW}33`, boxShadow: `0 4px 30px ${PURPLE_GLOW}33` }}>
          {/* Header */}
          <div className="mb-8">
            <h1
              className="text-4xl font-bold mb-2 tracking-wider"
              style={{ color: CYBER_PINK, fontFamily: "var(--font-myfont)" }}
            >
              User Profile
            </h1>
            <div style={{ height: "4px", width: "96px", backgroundColor: CYBER_PINK }}></div>
          </div>

          {/* Profile Picture & Info */}
            <div className="mb-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative shrink-0">
              <div
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden"
                style={{ border: `4px solid ${PURPLE_GLOW}80`, boxShadow: `0 4px 20px ${CYBER_PINK}4D` }}
              >
                <img src={displayPhoto} alt={name || "User"} className="w-full h-full object-cover" />
              </div>

              <div
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center"
                style={{ border: `2px solid #FFD700`, backgroundColor: "rgba(0, 0, 0, 0.8)" }}
              >
                <svg className="w-5 h-5" fill="#FFD700" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between items-center text-center sm:text-left">
              <h2
                className="text-2xl sm:text-3xl font-bold uppercase tracking-wider"
                style={{ color: PURPLE_GLOW, fontFamily: "var(--font-myfont)" }}
              >
                <MixedFontText text={name || "User"} />
              </h2>
              <div className="mt-2 sm:mt-0">
                <p style={{ color: CYBER_PINK }}>{email}</p>
                {contact && <p className="text-gray-300">📞 {contact}</p>}
                <p className="text-gray-400">Gender: {gender}</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div
                style={{ borderTop: `1px solid ${PURPLE_GLOW}4D`, width: "100%" }}
              ></div>
            </div>
            <div className="relative flex justify-center">
              <span
                className="px-4 text-sm uppercase tracking-wider"
                style={{ color: CYBER_PINK, backgroundColor: "rgba(0, 0, 0, 0.6)", fontFamily: "var(--font-myfont)" }}
              >
                Registered Events
              </span>
            </div>
          </div>

          {/* Events Grid */}
          {events?.length === 0 ? (
            <p className="text-gray-400 text-center">No events registered yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <div
                  key={event.eventId}
                  className="bg-slate-900/50 rounded-xl border transition-all p-4"
                  style={{ borderColor: `${PURPLE_GLOW}33` }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = PURPLE_GLOW)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${PURPLE_GLOW}33`)}
                >
                  <img
                    src={event.eventThumbnail}
                    alt={event.eventName}
                    className="rounded-lg w-full h-36 sm:h-40 object-cover"
                  />
                  <div className="mt-3">
                    <h3 className="text-lg font-semibold" style={{ color: PURPLE_GLOW }}>
                      {event.eventName}
                    </h3>
                    <p className="text-gray-400 text-sm">Team: {event.teamName || "—"}</p>
                    <p
                      className="text-sm mt-1"
                      style={{
                        color: event.isLeader ? CYBER_PINK : undefined,
                        fontWeight: event.isLeader ? "bold" : "normal",
                      }}
                    >
                      {event.isLeader ? "Team Leader" : "Member"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

{/* 💖 Match Preview Section */}
          {isPreRegisteredForGame && gameImageMatch?.selfImage && (
      <div className="flex flex-col items-center justify-center my-10">
        <h2 className="text-2xl font-bold text-center mb-6" style={{ color: PURPLE_GLOW }}>
          Let's see who is your Pair!
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
          {/* Left: User’s own uploaded image */}
          <div className="flex flex-col items-center">
            <img
              src={gameImageMatch.selfImage}
              alt="Your Photo"
                      className={`w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-full shadow-lg border-4 border-white`}
            />
            <p
              className={`mt-2 font-semibold text-white`}
            >
              You
            </p>
          </div>

          {/* Connector - rotated on mobile for vertical layout */}
          <div className="text-5xl rotate-90 sm:rotate-0">✨</div>
          {/* Connector - rotated on mobile for vertical layout */}
          <div className="text-5xl rotate-90 sm:rotate-0">✨</div>

          {/* Right: Matched partner or placeholder */}
            <div className="flex flex-col items-center">
            <img
              src={
                gameImageMatch.matchedImage ||
                (gender === "Female"
                  ? "https://res.cloudinary.com/db2f1elyx/image/upload/v1762196409/placeholder_boy_frhivr.png"
                  : "https://res.cloudinary.com/db2f1elyx/image/upload/v1762196430/placeholder_girl_tpjog4.png")
              }
              alt="Matched Partner"
              className={`w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-full shadow-lg border-4 border-white `}
            />
            <p
              className={`mt-2 font-semibold 
                 text-white
              `}
            >
              {gameImageMatch.matchedImage ? "Your Match" : "Coming Soon..."}
            </p>
          </div>
        </div>
      </div>
    )}





          {/* Upload Game Photo Button (only for pre-registered users) */}
          {/* Upload Game Photo Button (only for pre-registered users) */}
        <div className="mt-6 flex justify-center">
          {isPreRegisteredForGame ? (
            <>
              <input
                id="game-photo"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  await handleUploadGamePhoto(file);
                }}
              />
          <button
            onClick={() => document.getElementById("game-photo").click()}
            disabled={uploading}
            className="relative w-full bg-white text-black font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300   group overflow-hidden"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)',
              fontFamily: 'var(--font-myfont)',
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4h16v16H4z M12 9v6m0 0l-3-3m3 3l3-3"
                />
              </svg>
              {uploading ? "Uploading" : "Upload Your Photo on Kashish ground"}
            </span>
            <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>
        </>
      ) : (
        <p className="text-gray-400 text-center text-sm">
          You must pre-register for the game to upload your photo.
        </p>
      )}
        </div>


          {/* Download Ticket Button */}
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => handleGenerate("download")}
              disabled={downloadLoading}
              className="relative w-full font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={downloadLoading}
              className="relative w-full font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: downloadSuccess ? "#10B981" : PURPLE_GLOW,
                color: "black",
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)",
                fontFamily: "var(--font-myfont)",
                backgroundColor: downloadSuccess ? "#10B981" : PURPLE_GLOW,
                color: "black",
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)",
                fontFamily: "var(--font-myfont)",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {downloadLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Downloading...
                  </>
                ) : downloadSuccess ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Ticket Downloaded!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0 0l-4-4m4 4l4-4"
                      />
                    </svg>
                    Download Ticket
                  </>
                )}
                {downloadLoading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                    Downloading...
                  </>
                ) : downloadSuccess ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Ticket Downloaded!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0 0l-4-4m4 4l4-4"
                      />
                    </svg>
                    Download Ticket
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Logout Button */}
          <div className="mt-1 flex justify-center">
            <button
              onClick={handleLogout}
              className="relative w-full bg-red-500 text-white font-bold py-3 px-6 uppercase tracking-wider transition-all duration-300 hover:bg-red-400 group overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)",
                fontFamily: "var(--font-myfont)",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Logout
              </span>
            </button>
          </div>

          <p
            className="mt-6 text-center text-gray-400 text-sm"
            style={{ fontFamily: "var(--font-myfont)" }}
          >
            Keep your account information secure
          </p>
        </div>
      </div>
    </div>
  );
}
