"use client";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebaseClient";
import { doc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const { user, loading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/login");
      return;
    }

    const checkAdmin = async () => {
      const ref = doc(db, "admins", "email");
      const snap = await getDoc(ref);
      const admins = snap.exists() ? snap.data().list || [] : [];
      if (admins.includes(user.email)) {
        setIsAdmin(true);
      } else {
        alert("Access denied: Admins only");
        router.push("/profile");
      }
    };
    checkAdmin();
  }, [user, loading, router]);

  if (loading || !isAdmin) return <p>Checking access...</p>;

  return (
    <div className="p-6">
      <h1>Admin Panel</h1>
      <p>Welcome, {user.email}</p>
    </div>
  );
}
