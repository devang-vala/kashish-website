import { db } from "@/lib/firebaseClient";
import {
  collection,
  addDoc,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

export async function POST(req) {
  try {
    const body = await req.json();
    const { teamName, eventId, leader, members } = body;

    if (!teamName || !eventId || !leader || !leader.rollNumber || !members) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Missing required fields.",
        }),
        { status: 400 }
      );
    }

    const teamsRef = collection(db, "teams");
    const participantsRef = collection(db, "participants");
    const eventsRef = doc(db, "events", eventId);

    // 1️⃣ Fetch event info (to validate maxMembers)
    const eventSnap = await getDoc(eventsRef);
    if (!eventSnap.exists()) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Event '${eventId}' not found.`,
        }),
        { status: 404 }
      );
    }

    const eventData = eventSnap.data();
    const maxMembers = eventData.maxMembers || 1;

    if (members.length > maxMembers - 1) {
      return new Response(
        JSON.stringify({
          success: false,
          message: `Maximum ${maxMembers} members allowed for event '${eventId}'.`,
        }),
        { status: 400 }
      );
    }

    // 2️⃣ Check for duplicate registration (anyone already registered for this event)
    const allRollNumbers = [
      leader.rollNumber,
      ...members.map((m) => m.rollNumber),
    ];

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
              message: `Registration failed. Admission Number ${roll} is already registered.`,
            }),
            { status: 409 }
          );
        }
      }
    }

    // 3️⃣ Create team document
    const newTeam = {
      teamName,
      EventId: eventId,
      leaderName: leader.name,
      leaderPhone: leader.contact,
      leaderRollNumber: leader.rollNumber,
      members: members.map((m) => ({
        name: m.name,
        rollNumber: m.rollNumber,
      })),
      createdAt: serverTimestamp(),
    };

    const teamDocRef = await addDoc(teamsRef, newTeam);
    const teamId = teamDocRef.id;

    // 4️⃣ Update participants collection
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

    // ✅ 5️⃣ Success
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
      }),
      { status: 500 }
    );
  }
}
