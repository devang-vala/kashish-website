import { db } from "@/lib/firebaseClient";
import { adminAuth } from "@/lib/firebaseAdmin";
import { doc, getDoc, setDoc } from "firebase/firestore";

export async function POST(req) {
  try {
    // Verify admin authentication
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ success: false, message: "Unauthorized" }),
        { status: 401 }
      );
    }

    const idToken = authHeader.split("Bearer ")[1];
    let decodedToken;
    try {
      decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch (err) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid token" }),
        { status: 401 }
      );
    }

    // Verify admin access
    const adminRef = doc(db, "admins", "email");
    const adminSnap = await getDoc(adminRef);
    const adminList = adminSnap.exists() ? adminSnap.data().list || [] : [];

    if (!adminList.includes(decodedToken.email)) {
      return new Response(
        JSON.stringify({ success: false, message: "Admin access only" }),
        { status: 403 }
      );
    }

    const body = await req.json();
    const { uid } = body;

    if (!uid) {
      return new Response(
        JSON.stringify({ success: false, message: "UID is required" }),
        { status: 400 }
      );
    }

    // Fetch user
    const targetRef = doc(db, "users", uid);
    const targetSnap = await getDoc(targetRef);

    if (!targetSnap.exists()) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid ticket. User not found." }),
        { status: 404 }
      );
    }

    const userData = targetSnap.data();
    const attendance = userData.attendance || { day1: false, day2: false };

    // Determine which day to mark
    const today = new Date();
    const d = today.getDate();
    let markedDay = "";
    
    if (d === 14) {
      attendance.day1 = true;
      markedDay = "Day 1";
    } else if (d === 15) {
      attendance.day2 = true;
      markedDay = "Day 2";
    } else {
      // Default to day1 if not specific date
      attendance.day1 = true;
      markedDay = "Day 1";
    }

    await setDoc(targetRef, { attendance }, { merge: true });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Attendance marked for ${markedDay}`,
        userName: userData.name || "User",
        email: userData.email || "",
        markedDay
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error marking attendance:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      { status: 500 }
    );
  }
}
