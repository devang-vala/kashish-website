// src/app/api/admin/event-teams/route.js
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

export async function POST(req) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const idToken = authHeader.split("Bearer ")[1];
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userEmail = decodedToken.email;

    // Check if userEmail is whitelisted in admins/email/list[]
    const adminDocRef = adminDb.collection("admins").doc("email");
    const adminDoc = await adminDocRef.get();

    if (!adminDoc.exists) {
      return NextResponse.json({ error: "Admins list not found" }, { status: 404 });
    }

    const adminsList = adminDoc.data().list || [];
    if (!adminsList.includes(userEmail)) {
      return NextResponse.json({ error: "Forbidden: not an admin" }, { status: 403 });
    }

    // Read eventId from the request body
    const { eventId } = await req.json();
    if (!eventId) {
      return NextResponse.json({ error: "eventId is required" }, { status: 400 });
    }

    // Fetch teams for the given eventId
    const teamsSnapshot = await adminDb
      .collection("teams")
      .where("EventId", "==", eventId)
      .get();

    const teams = teamsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ success: true, teams });
  } catch (err) {
    console.error("Error fetching teams:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
