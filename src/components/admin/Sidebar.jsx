"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  LogOut,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Crown,
  Home
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { PartyPopper } from "lucide-react";
import { Mic2 } from "lucide-react";
import { QrCode } from "lucide-react";
import { Calendar1Icon } from "lucide-react";

export const Sidebar = ({ open, setOpen }) => {
  const { logout } = useAuth();

  return (
    <div className={cn(
      "flex flex-col h-full bg-[#401458] text-white shadow-xl transition-all duration-300 ease-in-out",
      "z-30"
    )}>
      {/* Top Section - Added Admin Dashboard title */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/20">
        <div className={cn(
          "transition-all duration-300 overflow-hidden",
          open ? "opacity-100 w-auto" : "opacity-0 w-0"
        )}>
          <h1 className="text-xl font-extrabold tracking-tight uppercase">
            Admin Dashboard
          </h1>
        </div>
      </div>

      {/* Nav Links - Rest remains the same */}
      <nav className="flex-1 mt-4 space-y-1">
        <Link
          href="/admin"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3] transition-colors"
        >
          <Home size={20} />
          {open && <span>Home</span>}
        </Link>
        
        <Link
          href="/admin/events"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3] transition-colors"
        >
          <Calendar size={20} />
          {open && <span>Events</span>}
        </Link>

        <Link
          href="/admin/scan"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
        >
          <QrCode size={20} />
          {open && <span>Scan Ticket</span>}
        </Link>

        <Link
          href="/admin/mr-miss-kashish"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3] transition-colors"
        >
          <Crown size={20} />
          {open && <span>Mr & Miss Kashish</span>}
        </Link>

        <Link
            href="/admin/attendance"
            className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3] transition-colors"
        >
        <Calendar1Icon size={20} />
        {open && <span>Attendance</span>}
        </Link>

        <Link
            href="/admin/singing-night"
            className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3] transition-colors"
        >
        <Mic2 size={20} />
        {open && <span>Singing Night</span>}
        </Link>
      </nav>

      {/* Bottom Buttons */}
      <div className="flex flex-col gap-3 p-4 border-t border-white/20">
        {/* Collapse / Expand Button */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-center w-full py-2 rounded-lg bg-[#4738b3] hover:bg-[#3b2e8d] transition-colors"
        >
          {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 py-2 font-bold text-black bg-[#F8D210] rounded-lg hover:bg-yellow-400 transition-colors"
        >
          <LogOut size={18} />
          {open && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};