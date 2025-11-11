"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import ProfileCompletionGuard from "@/components/ProfileCompletionGuard";
import UserDetailsDialogWrapper from "@/components/UserDetailsDialogWrapper";

export default function LayoutClientWrapper({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isMaintenancePage = pathname.startsWith("/maintenance");

  return (
    <>
      {!isAdminRoute && !isMaintenancePage && <Navbar />}
      <ProfileCompletionGuard>{children}</ProfileCompletionGuard>
      {!isAdminRoute && !isMaintenancePage && <Footer />}
      <UserDetailsDialogWrapper />
    </>
  );
}
