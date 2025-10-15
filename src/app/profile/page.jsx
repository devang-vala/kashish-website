"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div className="p-6">
      <h1>Profile</h1>
      <img src={user.photoURL} alt="Profile Pic" width={100} height={100} />
      <p>{user.displayName}</p>
      <p>{user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
