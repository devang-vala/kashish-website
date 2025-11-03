import { useState } from "react";
import { db } from "@/lib/firebaseClient";
import { doc, setDoc } from "firebase/firestore";
import { PlusCircle } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { cn } from "@/lib/utils";

export const AddEventButton = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    eventName: "",
    eventDesc: "",
    eventThumbnail: "",
    maxMembers: "",
    eventDate: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const eventId = uuidv4(); // Generate eventId
      const newEvent = {
        eventId,
        eventName: form.eventName,
        eventDesc: form.eventDesc,
        eventThumbnail: form.eventThumbnail,
        maxMembers: Number(form.maxMembers),
        eventDate: form.eventDate,
        deadline: form.deadline,
        totalTeams: 0,
        totalParticipants: 0,
      };

      // Use setDoc with the eventId as the document ID
      const eventDocRef = doc(db, "events", eventId);
      await setDoc(eventDocRef, newEvent);

      alert("Event added successfully!");

      setForm({
        eventName: "",
        eventDesc: "",
        eventThumbnail: "",
        maxMembers: "",
        eventDate: "",
        deadline: "",
      });

      setOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add event.");
    }

    setLoading(false);
  };

  return (
    <div className="mb-6">
      {/* Add Event Button */}
      <button
        onClick={() => setOpen(true)}
        className={cn(
          "flex items-center gap-2 px-4 py-2 font-bold rounded-lg shadow-md",
          "bg-[#FFD700] text-black hover:bg-yellow-400 active:translate-y-1 transition-transform"
        )}
      >
        <PlusCircle size={20} />
        Add Event
      </button>

      {/* Modal Form */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-[#E0E0E0] p-6 w-full max-w-md rounded-xl shadow-2xl border-4 border-black flex flex-col gap-4"
          >
            <h2 className="text-xl font-bold text-black mb-2">Add New Event</h2>

            <input
              type="text"
              name="eventName"
              placeholder="Event Name"
              value={form.eventName}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            <textarea
              name="eventDesc"
              placeholder="Event Description"
              value={form.eventDesc}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            <input
              type="url"
              name="eventThumbnail"
              placeholder="Thumbnail URL"
              value={form.eventThumbnail}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            <input
              type="number"
              name="maxMembers"
              placeholder="Max Members"
              value={form.maxMembers}
              onChange={handleChange}
              required
              min={0}
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            {/* New Date Fields */}
            <input
              type="date"
              name="eventDate"
              value={form.eventDate}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
              className="p-2 border-4 border-black rounded-lg shadow-inner text-black font-bold bg-[#F5F5F5] focus:outline-none"
            />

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
                {loading ? "Adding..." : "Add Event"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
