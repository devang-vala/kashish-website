import { db } from "@/lib/firebaseClient";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export async function GET() {
  try {
    // Fetch participant lists
    const gameRef = doc(db, "game", "participants");
    const gameSnap = await getDoc(gameRef);
    if (!gameSnap.exists()) {
      return Response.json({ error: "No participants found" }, { status: 404 });
    }

    const data = gameSnap.data();
    const boys = data.boys || [];
    const girls = data.girls || [];

    // Helper to fetch detailed user info
    const getUserData = async (uid) => {
      const userRef = doc(db, "users", uid);
      const snap = await getDoc(userRef);
      if (!snap.exists()) return null;
      const u = snap.data();
      return {
        uid,
        displayName: u.displayName || "Unknown",
        contact: u.contact || "N/A",
        email: u.email || "Unknown",
        gender: u.gender,
        selfImage: u.gameImageMatch?.selfImage || null,
      };
    };

    // Fetch all user documents in parallel
    const boyData = (await Promise.all(boys.map(b => getUserData(b.uid)))).filter(Boolean);
    const girlData = (await Promise.all(girls.map(g => getUserData(g.uid)))).filter(Boolean);

    return Response.json({
      boys: boyData,
      girls: girlData,
      totalBoys: boyData.length,
      totalGirls: girlData.length,
    });
  } catch (err) {
    console.error("GET /api/admin/game error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { pairs } = await req.json();
    if (!pairs || !Array.isArray(pairs)) {
      return Response.json({ error: "Invalid pair data" }, { status: 400 });
    }

    // Save pairs and update each user's matchedImage
    for (const { maleUid, femaleUid } of pairs) {
      const maleRef = doc(db, "users", maleUid);
      const femaleRef = doc(db, "users", femaleUid);

      const maleSnap = await getDoc(maleRef);
      const femaleSnap = await getDoc(femaleRef);

      if (!maleSnap.exists() || !femaleSnap.exists()) continue;

      const maleData = maleSnap.data();
      const femaleData = femaleSnap.data();
      const maleImage = maleData.gameImageMatch?.selfImage || null;
      const femaleImage = femaleData.gameImageMatch?.selfImage || null;

      if (!maleImage || !femaleImage) continue;

      await updateDoc(maleRef, { "gameImageMatch.matchedImage": femaleImage });
      await updateDoc(femaleRef, { "gameImageMatch.matchedImage": maleImage });
    }

    // Store all pairs centrally
    await setDoc(doc(db, "game", "matched"), { pairs }, { merge: true });

    return Response.json({ success: true });
  } catch (err) {
    console.error("POST /api/admin/game error:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
