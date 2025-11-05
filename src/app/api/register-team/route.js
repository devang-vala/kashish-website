import { db } from "@/lib/firebaseClient";
import { adminAuth } from "@/lib/firebaseAdmin";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

export async function POST(req) {
  try {
    // Verify user authentication
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ success: false, message: "Unauthorized: Missing token" }),
        { status: 401 }
      );
    }

    const idToken = authHeader.split("Bearer ")[1];
    let decodedToken;
    try {
      decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch (err) {
      return new Response(
        JSON.stringify({ success: false, message: "Unauthorized: Invalid token" }),
        { status: 401 }
      );
    }

    const userEmail = decodedToken.email;

    // Parse body
    const body = await req.json();
    const { teamName, eventId, leader, members } = body;

    if (!teamName || !eventId || !leader || !leader.rollNumber || !members) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields." }),
        { status: 400 }
      );
    }

    const teamsRef = collection(db, "teams");
    const participantsRef = collection(db, "participants");
    const eventsRef = collection(db, "events");

    // Find event by eventId field instead of document ID
    const eventQuery = query(eventsRef, where("eventId", "==", eventId));
    const eventSnapshot = await getDocs(eventQuery);

    if (eventSnapshot.empty) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Event '${eventId}' not found.`,
        }),
        { status: 404 }
      );
    }

    // Get the first matching event document
    const eventDoc = eventSnapshot.docs[0];
    const eventData = eventDoc.data();
    const eventDocId = eventDoc.id; // This is the actual Firestore document ID
    const eventRef = doc(db, "events", eventDocId);

    const maxMembers = eventData.maxMembers || 1;
    if (members.length > maxMembers - 1) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Maximum ${maxMembers} members allowed for this event.`,
        }),
        { status: 400 }
      );
    }

    // Ensure team name is unique (case + whitespace insensitive)
    const normalizedTeamName = teamName.trim().toLowerCase();

    const q = query(
      teamsRef,
      where("EventId", "==", eventId)
    );
    const teamDocs = await getDocs(q);
    const duplicate = teamDocs.docs.some(
      (doc) => doc.data().teamName.trim().toLowerCase() === normalizedTeamName
    );

    if (duplicate) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Team name '${teamName}' is already taken for this event.`,
        }),
        { status: 409 }
      );
    }

    // Check duplicate registration by roll number
    const allRollNumbers = [leader.rollNumber, ...members.map((m) => m.rollNumber)];

    for (const roll of allRollNumbers) {
      const participantDoc = doc(participantsRef, roll);
      const participantSnap = await getDoc(participantDoc);

      if (participantSnap.exists()) {
        const data = participantSnap.data();
        const alreadyRegistered = data.eventsRegistered?.some(
          (ev) => ev.eventId === eventId
        );
        if (alreadyRegistered) {
          return new Response(
            JSON.stringify({
              success: false,
              message: `Registration failed. Admission Number ${roll} is already registered in this event.`,
            }),
            { status: 409 }
          );
        }
      }
    }

    // Creating new team
    const newTeam = {
      teamName: teamName.trim(),
      EventId: eventId,
      leaderName: leader.name,
      leaderPhone: leader.contact,
      leaderRollNumber: leader.rollNumber,
      members: members.map((m) => ({
        name: m.name,
        rollNumber: m.rollNumber,
      })),
      createdAt: serverTimestamp(),
      createdBy: userEmail,
    };

    const teamDocRef = await addDoc(teamsRef, newTeam);
    const teamId = teamDocRef.id;

    // Register participants
    for (const roll of allRollNumbers) {
      const isLeader = roll === leader.rollNumber;
      const participantDoc = doc(participantsRef, roll);
      const participantSnap = await getDoc(participantDoc);

      if (participantSnap.exists()) {
        const prevData = participantSnap.data();
        await setDoc(
          participantDoc,
          {
            ...prevData,
            eventsRegistered: [
              ...(prevData.eventsRegistered || []),
              { eventId, teamId, isLeader },
            ],
          },
          { merge: true }
        );
      } else {
        const member = members.find((m) => m.rollNumber === roll);
        await setDoc(participantDoc, {
          rollNumber: roll,
          name: isLeader ? leader.name : member?.name || "",
          eventsRegistered: [{ eventId, teamId, isLeader }],
        });
      }
    }

    // Update event statistics
    const totalMembers = allRollNumbers.length;
    await updateDoc(eventRef, {
      totalTeams: increment(1),
      totalParticipants: increment(totalMembers),
    });

    return new Response(
      JSON.stringify({
        success: true,
        message: `Team '${teamName}' registered successfully!`,
        teamId,
      }),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error registering team:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Internal server error.",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}