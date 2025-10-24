"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebaseClient";

export default function VerifyTicket({ params }) {
  const { user } = useAuth();
  const [status, setStatus] = useState("Verifying...");

  useEffect(() => {
    async function verifyAndMark() {
      if (!user) return setStatus("Please log in to continue.");

      try {
        // Fetch admin list
        const adminRef = doc(db, "admins", "email");
        const adminSnap = await getDoc(adminRef);
        const adminList = adminSnap.exists() ? adminSnap.data().list || [] : [];

        if (!adminList.includes(user.email)) {
          setStatus("Unauthorized. Admin access only.");
          return;
        }

        const targetUid = params.uid;
        const targetRef = doc(db, "users", targetUid);
        const targetSnap = await getDoc(targetRef);

        if (!targetSnap.exists()) {
          setStatus("Invalid Ticket. User not found.");
          return;
        }

        const userData = targetSnap.data();
        const attendance = userData.attendance || { day1: false, day2: false };

        // Determine which day to mark (abhi ke liye just demo days dale hai)
        const today = new Date();
        const d = today.getDate();
        if (d === 24) attendance.day1 = true;
        else if (d === 25) attendance.day2 = true;

        await setDoc(targetRef, { attendance }, { merge: true });

        setStatus("Attendance marked successfully!");
      } catch (err) {
        console.error(err);
        setStatus("Error verifying ticket.");
      }
    }

    verifyAndMark();
  }, [user, params.uid]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white text-xl">
      {status}
    </div>
  );
}
