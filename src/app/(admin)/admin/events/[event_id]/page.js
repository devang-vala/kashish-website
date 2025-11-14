"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebaseClient";
import { collection, getDocs, query, where } from "firebase/firestore";
import { TeamsTable } from "@/components/admin/TeamsTable";

export default function TeamsPage({ params }) {
  const { event_id } = use(params);
  const router = useRouter();
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const fetchTeams = async () => {
      const eventId = event_id;

      if (!eventId) return;

      const q = query(
        collection(db, "teams"),
        where("eventId", "==", eventId)
      );
      const snap = await getDocs(q);
      setTeams(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    fetchTeams();
  }, [event_id]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Teams for {event_id}</h1>
        <button
          onClick={() => router.push(`/admin/events/${event_id}/add-leaderboard`)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Set Leaderboard
        </button>
      </div>
      <TeamsTable teams={teams} />
    </div>
  );
}
