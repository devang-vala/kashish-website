"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebaseClient";
import { collection, getDocs, query, where } from "firebase/firestore";
import { TeamsTable } from "@/components/admin/TeamsTable";

export default function TeamsPage({ params }) {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const fetchTeams = async () => {
      // Match param name with folder: [event_id]
      const eventId = params.event_id;

      if (!eventId) return; // safety check

      const q = query(
        collection(db, "teams"),
        where("eventId", "==", eventId) // Firestore field is "eventId", case-sensitive
      );
      const snap = await getDocs(q);
      setTeams(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    fetchTeams();
  }, [params.event_id]);

  return <TeamsTable teams={teams} />;
}
