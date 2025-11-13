import { db } from "@/lib/firebaseClient";
import { adminAuth } from "@/lib/firebaseAdmin";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";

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

        // Fetch all users
        const usersRef = collection(db, "users");
        const usersSnapshot = await getDocs(usersRef);

        const attendanceData = [];

        for (const userDoc of usersSnapshot.docs) {
            const data = userDoc.data();
            const attendance = data.attendance || { day1: false, day2: false };
            const email = data.email || "";

            // Get participant doc to fetch events participated
            let eventsParticipated = 0;
            if (email) {
                const participantId = email.split("@")[0].toUpperCase();
                const participantRef = doc(db, "participants", participantId);
                const participantSnap = await getDoc(participantRef);

                if (participantSnap.exists()) {
                    const participantData = participantSnap.data();
                    eventsParticipated = participantData.eventsRegistered?.length || 0;
                }
            }

            attendanceData.push({
                uid: userDoc.id,
                name: data.displayName || "Unknown",
                email: email,
                contact: data.contact || "",
                gender: data.gender || "",
                day1: attendance.day1 || false,
                day2: attendance.day2 || false,
                eventsParticipated: eventsParticipated,
            });
        }

        // Sort by events participated (most events first)
        attendanceData.sort((a, b) => b.eventsParticipated - a.eventsParticipated);

        return new Response(
            JSON.stringify({ success: true, data: attendanceData }),
            { status: 200 }
        );
    } catch (error) {
        console.error("Error fetching attendance:", error);
        return new Response(
            JSON.stringify({ success: false, message: "Internal server error" }),
            { status: 500 }
        );
    }
}
