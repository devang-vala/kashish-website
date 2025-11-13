import { db } from "@/lib/firebaseClient";
import { adminAuth } from "@/lib/firebaseAdmin";
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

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

    const body = await req.json();
    const { eventId, entries } = body;

    if (!eventId || !entries || !Array.isArray(entries)) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid request data" }),
        { status: 400 }
      );
    }

    // Validate entries
    for (const entry of entries) {
      if (!entry.teamName || !entry.leaderName || !entry.leaderRollNumber || entry.points === undefined) {
        return new Response(
          JSON.stringify({ success: false, message: "All fields are required for each entry" }),
          { status: 400 }
        );
      }
    }

    // Save leaderboard to Firestore
    const leaderboardRef = doc(db, "leaderboard", eventId);
    await setDoc(leaderboardRef, {
      eventId,
      entries: entries.map(e => ({
        teamName: e.teamName,
        leaderName: e.leaderName,
        leaderRollNumber: e.leaderRollNumber,
        points: Number(e.points),
      })),
      updatedAt: new Date().toISOString(),
      updatedBy: decodedToken.email,
    });

    return new Response(
      JSON.stringify({ success: true, message: "Leaderboard updated successfully" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating leaderboard:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      { status: 500 }
    );
  }
}

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get("eventId");
    const action = searchParams.get("action");

    if (!eventId) {
      return new Response(
        JSON.stringify({ success: false, message: "eventId is required" }),
        { status: 400 }
      );
    }

    // If action is "teams", fetch teams for admin form
    if (action === "teams") {
      const teamsQuery = query(
        collection(db, "teams"),
        where("eventId", "==", eventId)
      );
      const teamsSnapshot = await getDocs(teamsQuery);
      const teams = teamsSnapshot.docs.map(doc => ({
        id: doc.id,
        teamName: doc.data().teamName,
        leaderName: doc.data().leaderName,
        leaderRollNumber: doc.data().leaderRollNumber,
      }));

      return new Response(
        JSON.stringify({ success: true, teams }),
        { status: 200 }
      );
    }

    // Default: fetch leaderboard entries with event name
    const leaderboardRef = doc(db, "leaderboard", eventId);
    const leaderboardSnap = await getDoc(leaderboardRef);

    if (!leaderboardSnap.exists()) {
      return new Response(
        JSON.stringify({ success: true, entries: [], eventName: eventId }),
        { status: 200 }
      );
    }

    // Fetch event name
    const eventQuery = query(
      collection(db, "events"),
      where("eventId", "==", eventId)
    );
    const eventSnapshot = await getDocs(eventQuery);
    const eventName = eventSnapshot.empty ? eventId : eventSnapshot.docs[0].data().eventName;

    const data = leaderboardSnap.data();
    return new Response(
      JSON.stringify({ success: true, entries: data.entries || [], eventName }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching data:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      { status: 500 }
    );
  }
}
