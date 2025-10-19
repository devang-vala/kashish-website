import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";


async function getTeamName(teamId) {
  if (!teamId) return "";

  try {
    const teamRef = adminDb.collection("teams").doc(teamId);
    const teamSnap = await teamRef.get();
    if (teamSnap.exists) {
      return teamSnap.data().teamName || "";
    } else {
      return "";
    }
  } catch (err) {
    console.error("Error fetching team name:", err.message);
    return "";
  }
}


export async function GET(req) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const idToken = authHeader.split("Bearer ")[1];
    const decoded = await adminAuth.verifyIdToken(idToken);
    const email = decoded.email;
    const emailPrefix = email.split("@")[0].toUpperCase();

    // Admin special case
    if (emailPrefix === "ADMIN") {
      return NextResponse.json({
        message: "You are logged in as admin. Profile details are limited.",
        user: { email },
      });
    }

    // Fetch base user info
    const userRef = adminDb.collection("users").doc(decoded.uid);
    const userSnap = await userRef.get();

    const userData = userSnap.exists ? userSnap.data() : {};

    // Fetch participant info
    const participantRef = adminDb.collection("participants").doc(emailPrefix);
    const participantSnap = await participantRef.get();

    if (!participantSnap.exists) {
      return NextResponse.json({ error: "Participant data not found." }, { status: 404 });
    }

    const participantData = participantSnap.data();

    // Build enriched event info
    const eventsRegistered = participantData.eventsRegistered || [];
    const enrichedEvents = [];

    for (const e of eventsRegistered) {
      const eventRef = adminDb.collection("events").doc(e.eventId);
      const eventSnap = await eventRef.get();
      if (!eventSnap.exists) continue;

      const event = eventSnap.data();

      // Fetch team name
      let teamName = "";
      try {
        const teamRef = adminDb
          .collection("events")
          .doc(e.eventId)
          .collection("teams")
          .doc(e.teamId);
        const teamSnap = await teamRef.get();
        if (teamSnap.exists) teamName = teamSnap.data().teamName || "";
      } catch (err) {
        console.warn("Error fetching team name:", err.message);
      }

      enrichedEvents.push({
        eventName: event.eventName,
        eventThumbnail: event.eventThumbnail,
        eventId: e.eventId,
        teamName: await getTeamName(e.teamId),
        isLeader: e.isLeader,
      });
    }

    return NextResponse.json({
      ok: true,
      user: {
        name: userData.name || decoded.name || "Anonymous User",
        email,
        gender: userData.gender || participantData.gender || "Male",
        contact: participantData.contact || "",
        events: enrichedEvents,
      },
    });
  } catch (err) {
    console.error("Error in /api/user/profile:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
