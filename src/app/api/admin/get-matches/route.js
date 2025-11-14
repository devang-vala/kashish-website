import { db } from "@/lib/firebaseClient";
import { adminAuth } from "@/lib/firebaseAdmin";
import { doc, getDoc } from "firebase/firestore";

export async function GET(req) {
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

    // Fetch matched pairs from game/matched document
    const matchedRef = doc(db, "game", "matched");
    const matchedSnap = await getDoc(matchedRef);

    if (!matchedSnap.exists()) {
      return new Response(
        JSON.stringify({ success: true, matches: [] }),
        { status: 200 }
      );
    }

    const matchedData = matchedSnap.data();
    const pairs = matchedData.pairs || [];

    // Fetch user details for each pair
    const matchesWithDetails = [];

    for (const pair of pairs) {
      const { maleUid, femaleUid } = pair;

      // Fetch male user details
      const maleRef = doc(db, "users", maleUid);
      const maleSnap = await getDoc(maleRef);
      const maleData = maleSnap.exists() ? maleSnap.data() : null;

      // Fetch female user details
      const femaleRef = doc(db, "users", femaleUid);
      const femaleSnap = await getDoc(femaleRef);
      const femaleData = femaleSnap.exists() ? femaleSnap.data() : null;

      if (maleData && femaleData) {
        matchesWithDetails.push({
          male: {
            uid: maleUid,
            name: maleData.displayName || maleData.name || "Unknown",
            email: maleData.email || "",
            rollNumber: maleData.email ? maleData.email.split("@")[0].toUpperCase() : "",
            selfImage: maleData.gameImageMatch?.selfImage || null,
            matchedImage: maleData.gameImageMatch?.matchedImage || null,
          },
          female: {
            uid: femaleUid,
            name: femaleData.displayName || femaleData.name || "Unknown",
            email: femaleData.email || "",
            rollNumber: femaleData.email ? femaleData.email.split("@")[0].toUpperCase() : "",
            selfImage: femaleData.gameImageMatch?.selfImage || null,
            matchedImage: femaleData.gameImageMatch?.matchedImage || null,
          },
        });
      }
    }

    return new Response(
      JSON.stringify({ success: true, matches: matchesWithDetails }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching matches:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Internal server error" }),
      { status: 500 }
    );
  }
}
