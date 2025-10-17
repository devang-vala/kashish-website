"use client";
import { useState, useEffect } from "react";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebaseClient";
import { doc, getDoc } from "firebase/firestore";
import { redirect } from "next/navigation";

export default function AdminLayout({ children }) {
  const { user, loading } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      if (user?.email) {
        const adminRef = doc(db, "admins", "email");
        const adminSnap = await getDoc(adminRef);
        const admins = adminSnap.exists() ? adminSnap.data().list || [] : [];
        setIsAdmin(admins.includes(user.email));
      }
    };
    checkAdmin();
  }, [user]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!user) return redirect("/login");
  if (!isAdmin) return <div className="p-10 text-center">Unauthorized</div>;

  return (
    <div className="flex h-screen bg-[#f9f9f9] text-gray-900">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div
        className={`flex flex-col flex-1 overflow-y-auto transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
