import { db } from "@/lib/firebaseClient";
import { doc, getDoc, setDoc } from "firebase/firestore";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const uid = searchParams.get("uid");
    if (!uid) return Response.json({ error: "Missing uid" }, { status: 400 });

    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return Response.json({ registered: false, full: false });
    }

    const userData = userSnap.data();
    return Response.json({
      registered: !!userData.preRegisteredForGame,
      full: false,
    });
  } catch (err) {
    console.error("GET /api/game-pre-register error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { uid } = await req.json();
    if (!uid) return Response.json({ error: "Missing uid" }, { status: 400 });

    // Get user's gender from Firestore
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) return Response.json({ error: "User not found" }, { status: 404 });

    const userData = userSnap.data();
    const gender = userData.gender;
    if (!gender) return Response.json({ error: "Gender not found" }, { status: 400 });

    // Retrieve current game participants
    const gameRef = doc(db, "game", "participants");
    const gameSnap = await getDoc(gameRef);
    const gameData = gameSnap.exists() ? gameSnap.data() : { boys: [], girls: [] };

    // Select target list based on gender
    const list = gender === "Male" ? gameData.boys : gameData.girls;

    // Prevent duplicate registration
    if (list.some((p) => p.uid === uid))
      return Response.json({ success: false, message: "Already registered" });

    // Check gender-specific limit
    if (list.length >= 50) return Response.json({ success: false, full: true });

    // Add user entry to the selected list
    list.push({ uid, timestamp: new Date().toISOString() });

    // Update game participants document
    await setDoc(
      gameRef,
      gender === "Male" ? { boys: list } : { girls: list },
      { merge: true }
    );

    // Mark user as pre-registered in users collection
    await setDoc(
      userRef,
      {
        preRegisteredForGame: true,
        gameImageMatch: { selfImage: null, matchedImage: null },
      },
      { merge: true }
    );

    // Send success response
    return Response.json({ success: true, full: false });
  } catch (err) {
    console.error("POST /api/game-pre-register error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
