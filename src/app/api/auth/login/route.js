// src/app/api/auth/login/route.js
import { db } from "@/lib/firebaseClient";
import { doc, getDoc } from "firebase/firestore";

export async function POST(req) {
  try {
    const { email } = await req.json();

    // Pattern: U25xxDDD or I25xxDDD
    // const allowedPattern = /^[UI]24[a-zA-Z]{2}[0-9]{3}.[a-zA-Z]{3,}.svnit.ac.in$/;
    const allowedPattern = /^[ui]24[a-z]{2}[0-9]{3}@(?:[a-z]+\.)?svnit\.ac\.in$/i;


    // Check admin list
    const adminRef = doc(db, "admins", "email");
    const adminSnap = await getDoc(adminRef);
    const adminList = adminSnap.exists() ? adminSnap.data().list || [] : [];

    const isAllowed = allowedPattern.test(email) || adminList.includes(email);

    if (!isAllowed) {
      console.warn("Rejected email:", email);
      return new Response(
        JSON.stringify({ ok: false, message: "Email not allowed." }),
        { status: 403 }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, message: "Email accepted." }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Error in login route:", err);
    return new Response(JSON.stringify({ ok: false, message: err.message }), {
      status: 500,
    });
  }
}
