"use client";
import { useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebaseClient";
import { doc, updateDoc, getDocs, collection, query, where } from "firebase/firestore";
import { Edit3, CalendarDays, Timer } from "lucide-react";

export const EventCard = ({ event }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    eventName: event.eventName,
    eventDesc: event.eventDesc,
    eventThumbnail: event.eventThumbnail,
    maxMembers: event.maxMembers,
    eventDate: event.eventDate || "",
    deadline: event.deadline || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check teams size if maxMembers is decreasing
      if (form.maxMembers < event.maxMembers) {
        const q = query(collection(db, "teams"), where("eventId", "==", event.eventId));
        const snap = await getDocs(q);
        const maxTeamSize = Math.max(
          0,
          ...snap.docs.map((doc) => (doc.data().members?.length || 0))
        );

        if (form.maxMembers < maxTeamSize) {
          alert(
            `Cannot decrease max members below ${maxTeamSize} because a team already has more members.`
          );
          setLoading(false);
          return;
        }
      }

      // Update event in Firestore
      const eventRef = doc(db, "events", event.id);
      await updateDoc(eventRef, {
        eventName: form.eventName,
        eventDesc: form.eventDesc,
        eventThumbnail: form.eventThumbnail,
        maxMembers: Number(form.maxMembers),
        eventDate: form.eventDate,
        deadline: form.deadline,
      });

      alert("Event updated successfully!");
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to update event.");
    }

    setLoading(false);
  };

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

          {event.eventDate && (
            <p className="flex items-center gap-1">
              <CalendarDays size={16} />
              Event Date: {new Date(event.eventDate).toLocaleDateString()}
            </p>
          )}
          {event.deadline && (
            <p className="flex items-center gap-1">
              <Timer size={16} />
              Deadline: {new Date(event.deadline).toLocaleDateString()}
            </p>
          )}
        </div>

        <div className="mt-3 grid grid-cols-12 gap-4">
          {/* Left Button (View Teams) */}
          <div className="col-span-12 md:col-span-5 flex justify-center md:justify-start">
            <Link
              href={`/admin/events/${event.id}`}
              className="flex items-center w-full gap-1 px-4 py-2 bg-[#F8D210] border-2 border-black font-bold rounded-lg text-black hover:scale-[1.03] active:scale-[0.97] shadow-[4px_4px_0_#000]"
            >
              View Teams
            </Link>
          </div>

          {/* Right Button (Edit Event) */}
          <div className="col-span-12 md:col-span-4 flex justify-center md:justify-end">
            <button
              onClick={() => setOpen(true)}
              className="flex items-center w-full gap-1 px-4 py-2 bg-[#5A4FCF] border-2 border-black font-bold rounded-lg text-white hover:scale-[1.03] active:scale-[0.97] shadow-[4px_4px_0_#000] text-center"
            >
              <Edit3 size={16} />
              &nbsp;Edit
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-[#E0E0E0] p-6 w-full max-w-md rounded-xl shadow-2xl border-4 border-black flex flex-col gap-4"
          >
            <h2 className="text-xl font-bold text-black mb-2">Edit Event</h2>

            {/* Event Name */}
            <label className="text-sm font-semibold text-black">Event Name</label>
            <input
              type="text"
              name="eventName"
              placeholder="Enter event name"
              value={form.eventName}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Description */}
            <label className="text-sm font-semibold text-black">Event Description</label>
            <textarea
              name="eventDesc"
              placeholder="Enter description"
              value={form.eventDesc}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Thumbnail */}
            <label className="text-sm font-semibold text-black">Thumbnail URL</label>
            <input
              type="url"
              name="eventThumbnail"
              placeholder="Enter thumbnail URL"
              value={form.eventThumbnail}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Max Members */}
            <label className="text-sm font-semibold text-black">Max Members</label>
            <input
              type="number"
              name="maxMembers"
              placeholder="Enter maximum members"
              value={form.maxMembers}
              onChange={handleChange}
              required
              min={0}
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Event Date */}
            <label className="text-sm font-semibold text-black flex items-center gap-1">
              <CalendarDays size={16} /> Event Date
            </label>
            <input
              type="date"
              name="eventDate"
              value={form.eventDate}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Deadline */}
            <label className="text-sm font-semibold text-black flex items-center gap-1">
              <Timer size={16} /> Registration Deadline
            </label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* Buttons */}
            <div className="flex justify-between mt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 font-bold rounded-lg border-4 border-black hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 font-bold rounded-lg shadow-md border-4 border-black bg-[#FFD700] hover:bg-yellow-400 transition"
              >
                {loading ? "Updating..." : "Update Event"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
