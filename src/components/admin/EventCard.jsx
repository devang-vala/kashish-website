"use client";
import Link from "next/link";

export const EventCard = ({ event }) => {
  return (
    <div className="bg-white border-4 border-black rounded-xl shadow-[6px_6px_0_#000] hover:-translate-y-1 transition-transform">
      <img
        src={event.eventThumbnail || "/placeholder.png"}
        alt={event.eventName}
        className="w-full h-40 object-cover border-b-4 border-black rounded-t-lg"
      />
      <div className="p-4">
        <h2 className="text-xl font-extrabold uppercase">{event.eventName}</h2>
        <p className="text-gray-700 text-sm mt-1">{event.eventDesc}</p>

        <div className="mt-2 text-sm font-medium">
          <p>Teams: {event.totalTeams || 0}</p>
          <p>Participants: {event.totalParticipants || 0}</p>
        </div>

        <Link
          href={`/admin/events/${event.id}`}
          className="inline-block mt-3 px-4 py-2 bg-[#F8D210] border-2 border-black font-bold rounded-lg hover:scale-[1.03] active:scale-[0.97] shadow-[4px_4px_0_#000]"
        >
          View Teams
        </Link>
      </div>
    </div>
  );
};
