"use client";
import { useAuth } from "@/context/AuthContext";
import { Menu } from "lucide-react";

export const Header = ({ setSidebarOpen }) => {
  const { user } = useAuth();

  return (
    <header className="w-full text-white  px-6 py-3 shadow-[0_4px_0_#000]">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Empty space to balance layout */}
        <div className="flex items-center">
          {/* Menu button only visible on mobile */}
          <button
            onClick={() => setSidebarOpen(prev => !prev)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-800 md:hidden" // Added md:hidden
          >
            <Menu size={20} />
          </button>
        </div>

        {/* Right side - User info */}
        {user && (
          <div className="flex items-center gap-3  px-3 py-1  bg-white-100">
            {user.photoURL && (
              <img
                src={user.photoURL}
                alt="Profile"
                
              />
            )}
            
          </div>
        )}
      </div>
    </header>
  );
};