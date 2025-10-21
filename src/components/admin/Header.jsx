"use client";
import { useAuth } from "@/context/AuthContext";

export const Header = ({ setSidebarOpen }) => {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between bg-[#5A4FCF] text-white border-b-4 border-black px-6 py-3 shadow-[0_4px_0_#000]">
      <h1 className="text-xl font-extrabold tracking-tight uppercase">
        Admin Dashboard
      </h1>
      {user && (
        <div className="flex items-center gap-3 border-2 border-white px-3 py-1 rounded-lg">
          {user.photoURL && (
            <img
              src={user.photoURL}
              alt="Profile"
              className="w-9 h-9 rounded-full border-2 border-white"
            />
          )}
          <span className="font-bold">{user.displayName || "Admin"}</span>
        </div>
      )}
    </header>
  );
};
