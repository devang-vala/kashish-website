"use client";
import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebaseClient";

export default function AddLeaderboardPage({ params }) {
  const { event_id } = use(params);
  const router = useRouter();

  const [teams, setTeams] = useState([]);
  const [entries, setEntries] = useState([{ teamName: "", leaderName: "", leaderRollNumber: "", points: "" }]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const token = await user.getIdToken();
        const res = await fetch(`/api/admin/leaderboard?eventId=${event_id}&action=teams`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) {
          setTeams(data.teams);
        }
      } catch (error) {
        console.error("Error fetching teams:", error);
      }
    };

    fetchTeams();
  }, [event_id]);

  const addEntry = () => {
    setEntries([...entries, { teamName: "", leaderName: "", leaderRollNumber: "", points: "" }]);
  };

  const removeEntry = (index) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  const updateEntry = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;

    // Auto-fill leader info when team is selected (case-insensitive)
    if (field === "teamName") {
      const team = teams.find(t => t.teamName.toLowerCase() === value.toLowerCase());
      if (team) {
        updated[index].teamName = team.teamName; // Use exact team name
        updated[index].leaderName = team.leaderName;
        updated[index].leaderRollNumber = team.leaderRollNumber;
      }
    }

    setEntries(updated);
  };

  // Get available teams (exclude already added teams)
  const getAvailableTeams = (currentIndex) => {
    const usedTeamNames = entries
      .map((e, i) => i !== currentIndex ? e.teamName.toLowerCase() : null)
      .filter(Boolean);
    return teams.filter(team => !usedTeamNames.includes(team.teamName.toLowerCase()));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Check for duplicate teams
    const teamNames = entries.map(e => e.teamName.toLowerCase());
    const hasDuplicates = teamNames.some((name, idx) => teamNames.indexOf(name) !== idx);
    
    if (hasDuplicates) {
      setMessage("Error: Duplicate teams found. Each team can only appear once.");
      setLoading(false);
      return;
    }

    try {
      const user = auth.currentUser;
      if (!user) {
        setMessage("Not authenticated");
        setLoading(false);
        return;
      }

      const token = await user.getIdToken();
      const res = await fetch("/api/admin/leaderboard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ eventId: event_id, entries }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("Leaderboard saved successfully!");
        setTimeout(() => router.push(`/admin/events/${event_id}`), 1500);
      } else {
        setMessage(data.message || "Failed to save leaderboard");
      }
    } catch (error) {
      setMessage("Error saving leaderboard");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add Leaderboard Entries</h1>
      <p className="text-gray-600 mb-4">Event ID: {event_id}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {entries.map((entry, index) => (
          <div key={index} className="border p-4 rounded-lg bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold">Entry {index + 1}</h3>
              {entries.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeEntry(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Team Name</label>
                <input
                  type="text"
                  list={`teams-${index}`}
                  value={entry.teamName}
                  onChange={(e) => updateEntry(index, "teamName", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
                <datalist id={`teams-${index}`}>
                  {getAvailableTeams(index).map((team) => (
                    <option key={team.id} value={team.teamName} />
                  ))}
                </datalist>
                {entry.teamName && entries.filter((e, i) => i !== index && e.teamName.toLowerCase() === entry.teamName.toLowerCase()).length > 0 && (
                  <p className="text-red-500 text-sm mt-1">⚠️ This team is already added</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Leader Name</label>
                <input
                  type="text"
                  value={entry.leaderName}
                  onChange={(e) => updateEntry(index, "leaderName", e.target.value)}
                  className="w-full border rounded px-3 py-2 bg-gray-100"
                  required
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Leader Roll Number</label>
                <input
                  type="text"
                  value={entry.leaderRollNumber}
                  onChange={(e) => updateEntry(index, "leaderRollNumber", e.target.value)}
                  className="w-full border rounded px-3 py-2 bg-gray-100"
                  required
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Points</label>
                <input
                  type="number"
                  value={entry.points}
                  onChange={(e) => updateEntry(index, "points", e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addEntry}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg py-3 text-gray-600 hover:border-gray-400 hover:text-gray-800"
        >
          + Add Another Entry
        </button>

        {message && (
          <div className={`p-3 rounded ${message.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {message}
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Save Leaderboard"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 border rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
