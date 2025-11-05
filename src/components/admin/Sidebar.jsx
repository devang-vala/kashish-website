"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Menu,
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

export const Sidebar = ({ open, setOpen }) => {
  const { logout } = useAuth();

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-30 flex flex-col bg-[#5A4FCF] text-white shadow-xl transition-all duration-300 ease-in-out",
        open ? "w-64" : "w-20"
      )}
    >
      {/* Top Section */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/20">
        <div
          className={`text-2xl font-bold transition-all duration-300 ${
            open ? "opacity-100" : "opacity-0 w-0"
          }`}
        >
          <span style={{ fontFamily: 'Arial'}}>Kashish</span>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 mt-4 space-y-1">
        <Link
          href="/admin"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
        >
          <Home size={20} />
          {open && <span>Home</span>}
        </Link>
        
        <Link
          href="/admin/events"
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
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
          className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
        >
          <Crown size={20} />
          {open && <span>Mr & Miss Kashish</span>}
        </Link>

        <Link
            href="/admin/dancing-night"
            className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
        >
        <PartyPopper size={20} />
        {open && <span>Dancing Night</span>}
        </Link>

        <Link
            href="/admin/singing-night"
            className="flex items-center gap-3 px-6 py-3 hover:bg-[#4738b3]"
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
          className="flex items-center justify-center w-full py-2 rounded-lg bg-[#4738b3] hover:bg-[#3b2e8d] transition"
        >
          {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 py-2 font-bold text-black bg-[#F8D210] rounded-lg hover:bg-yellow-400 transition"
        >
          <LogOut size={18} />
          {open && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};
