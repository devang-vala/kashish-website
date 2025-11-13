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
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-black p-8">
      <div className="max-w-4xl mx-auto">
        <h1 
          className="text-5xl font-bold mb-4 text-center"
          style={{ 
            fontFamily: 'var(--font-myfont)',
            color: '#FF66CC',
            textShadow: '0 0 20px rgba(255, 102, 204, 0.5)'
          }}
        >
          ADD LEADERBOARD
        </h1>
        <p className="text-cyan-400 text-center mb-8" style={{ fontFamily: 'var(--font-myfont)' }}>
          Event: {event_id}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {entries.map((entry, index) => (
            <div 
              key={index} 
              className="relative bg-black/60 backdrop-blur-sm border-2 border-[#FF66CC]/50 p-6"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
              }}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-[#FF66CC] text-xl">Entry {index + 1}</h3>
                {entries.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEntry(index)}
                    className="text-red-400 hover:text-red-300 font-bold"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Team Name</label>
                  <input
                    type="text"
                    list={`teams-${index}`}
                    value={entry.teamName}
                    onChange={(e) => updateEntry(index, "teamName", e.target.value)}
                    className="w-full border-2 border-[#C084FC]/50 bg-black/40 text-white px-3 py-2 focus:border-[#FF66CC] focus:outline-none"
                    required
                  />
                  <datalist id={`teams-${index}`}>
                    {getAvailableTeams(index).map((team) => (
                      <option key={team.id} value={team.teamName} />
                    ))}
                  </datalist>
                  {entry.teamName && entries.filter((e, i) => i !== index && e.teamName.toLowerCase() === entry.teamName.toLowerCase()).length > 0 && (
                    <p className="text-red-400 text-sm mt-1">⚠️ This team is already added</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Leader Name</label>
                  <input
                    type="text"
                    value={entry.leaderName}
                    className="w-full border-2 border-[#C084FC]/30 bg-black/20 text-gray-400 px-3 py-2"
                    required
                    readOnly
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Leader Roll Number</label>
                  <input
                    type="text"
                    value={entry.leaderRollNumber}
                    className="w-full border-2 border-[#C084FC]/30 bg-black/20 text-gray-400 px-3 py-2"
                    required
                    readOnly
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">Points</label>
                  <input
                    type="number"
                    value={entry.points}
                    onChange={(e) => updateEntry(index, "points", e.target.value)}
                    className="w-full border-2 border-[#C084FC]/50 bg-black/40 text-white px-3 py-2 focus:border-[#FF66CC] focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addEntry}
            className="w-full border-2 border-dashed border-[#FF66CC]/50 py-4 text-[#FF66CC] hover:border-[#FF66CC] hover:bg-[#FF66CC]/10 transition-all font-bold"
          >
            + Add Another Entry
          </button>

          {message && (
            <div className={`p-4 border-2 ${message.includes("success") ? "bg-green-900/50 text-green-300 border-green-500/50" : "bg-red-900/50 text-red-300 border-red-500/50"}`}>
              {message}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#C084FC] text-black font-bold py-3 uppercase tracking-wider transition-all duration-300 hover:bg-[#FF66CC] hover:shadow-lg hover:shadow-[#FF66CC]/50 disabled:bg-gray-600 disabled:text-gray-400"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              {loading ? "Saving..." : "Save Leaderboard"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-8 py-3 border-2 border-[#FF66CC]/50 text-[#FF66CC] font-bold uppercase hover:bg-[#FF66CC]/10 transition-all"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
