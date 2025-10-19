// src/app/profile/page.js
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();
  const [profile, setProfile] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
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

  if (loading || !profile) return <p className="p-6">Loading...</p>;
  if (profile.error)
    return <p className="p-6 text-red-500">{profile.error}</p>;
  if (profile.message)
    return <p className="p-6 text-yellow-500">{profile.message}</p>;

  const { name, email, gender, contact, events } = profile.user;
  const fallbackPhoto =
    gender.toLowerCase() === "female"
      ? "/profile/female.png"
      : "/profile/male.png";

  const displayPhoto = user.photoURL || fallbackPhoto;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 flex flex-col items-center">
      <div className="max-w-5xl w-full bg-slate-800/40 backdrop-blur-md rounded-2xl shadow-2xl border border-cyan-500/20 p-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <img
            src={displayPhoto}
            alt="Profile Photo"
            width={150}
            height={150}
            className="rounded-full border-4 border-cyan-400 shadow-lg"
          />

          <div className="flex flex-col justify-center space-y-3">
            <h1 className="text-3xl font-bold text-yellow-400">{name}</h1>
            <p className="text-cyan-300">{email}</p>
            {contact && <p className="text-gray-300">📞 {contact}</p>}
            <p className="text-gray-400">Gender: {gender}</p>
          </div>
        </div>

        {/* Events Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
            Registered Events
          </h2>

          {events.length === 0 ? (
            <p className="text-gray-400">No events registered yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <div
                  key={event.eventId}
                  className="bg-slate-900/50 rounded-xl border border-cyan-500/20 hover:border-cyan-400 transition-all p-4"
                >
                  <img
                    src={event.eventThumbnail}
                    alt={event.eventName}
                    width={400}
                    height={200}
                    className="rounded-lg w-full h-40 object-cover"
                  />
                  <div className="mt-3">
                    <h3 className="text-lg font-semibold text-cyan-300">
                      {event.eventName}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      Team: {event.teamName || "—"}
                    </p>
                    <p
                      className={`text-sm mt-1 ${
                        event.isLeader
                          ? "text-yellow-400 font-semibold"
                          : "text-gray-400"
                      }`}
                    >
                      {event.isLeader ? "Team Leader" : "Member"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={logout}
            className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition-all"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
