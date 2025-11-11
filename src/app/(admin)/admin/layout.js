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
  const [checkingAdmin, setCheckingAdmin] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      if (user?.email) {
        try {
          const adminRef = doc(db, "admins", "email");
          const adminSnap = await getDoc(adminRef);
          const admins = adminSnap.exists() ? adminSnap.data().list || [] : [];
          setIsAdmin(admins.includes(user.email));
        } catch (error) {
          console.error("Error checking admin status:", error);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setCheckingAdmin(false);
    };
    
    if (user) {
      checkAdmin();
    } else {
      setCheckingAdmin(false);
    }
  }, [user]);

  if (loading || checkingAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f9f9f9]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5A4FCF] mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return redirect("/login");
  
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f9f9f9]">
        <div className="text-center p-8 border-4 border-black rounded-xl bg-white shadow-[6px_6px_0_#000]">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Unauthorized Access</h1>
          <p className="text-gray-700">You don't have permission to access the admin panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#f9f9f9] text-gray-900 overflow-hidden">
      {/* Fixed Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 transition-all duration-300 ${
        sidebarOpen ? "w-64" : "w-20"
      }`}>
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      </div>

      {/* Main Content Area */}
      <div className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ${
        sidebarOpen ? "ml-64" : "ml-20"
      }`}>
        {/* Header - This IS the purple box at the very top */}
        <Header setSidebarOpen={setSidebarOpen} />
        
        {/* Scrollable Content - NO top padding */}
        <main className="flex-1 overflow-auto bg-[#f9f9f9]">
          {children}
        </main>
      </div>
    </div>
  );
}