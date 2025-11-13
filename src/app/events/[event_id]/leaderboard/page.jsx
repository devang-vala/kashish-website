"use client";
import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LeaderboardPage({ params }) {
  const { event_id } = use(params);
  const router = useRouter();
  const [entries, setEntries] = useState([]);
  const [eventName, setEventName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch(`/api/admin/leaderboard?eventId=${event_id}`);
        const data = await res.json();
        
        if (data.success) {
          // Sort by points descending
          const sorted = [...data.entries].sort((a, b) => b.points - a.points);
          setEntries(sorted);
          setEventName(data.eventName || event_id);
        } else {
          setError(data.message || "Failed to load leaderboard");
        }
      } catch (err) {
        setError("Error loading leaderboard");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [event_id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading leaderboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">No Leaderboard Yet</h2>
          <p className="text-gray-600">The leaderboard for this event hasn't been published.</p>
          <button
            onClick={() => router.back()}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative w-full overflow-x-hidden">
      {/* Background with overlay */}
      <div 
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dsh447lvk/image/upload/v1760972067/event-bg_z4g5iu.jpg')",
          zIndex: -1
        }}
      >
        <div className="absolute inset-0 bg-black/80"></div>
      </div>

      <div className="relative z-10 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 
              className="text-6xl md:text-8xl font-bold mb-4"
              style={{ 
                fontFamily: 'var(--font-myfont)',
                color: '#FF66CC',
                WebkitTextFillColor: '#FF66CC',
                textShadow: '0 0 30px rgba(255, 102, 204, 0.6), 0 0 60px rgba(255, 102, 204, 0.4)'
              }}
            >
              LEADERBOARD
            </h1>
            <p className="text-cyan-400 text-xl" style={{ fontFamily: 'var(--font-myfont)' }}>
              {eventName}
            </p>
          </div>

          {/* Leaderboard Table with edge cut */}
          <div className="relative">
            <div 
              className="relative bg-black/60 backdrop-blur-sm border-2 border-[#FF66CC]/50 overflow-hidden"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%)',
              }}
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#FF66CC]/30">
                      <th className="px-6 py-4 text-left font-bold text-[#FF66CC] text-lg">RANK</th>
                      <th className="px-6 py-4 text-left font-bold text-[#FF66CC] text-lg">TEAM</th>
                      <th className="px-6 py-4 text-left font-bold text-[#FF66CC] text-lg">LEADER</th>
                      <th className="px-6 py-4 text-left font-bold text-[#FF66CC] text-lg">ROLL NO</th>
                      <th className="px-6 py-4 text-right font-bold text-[#FF66CC] text-lg">POINTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry, index) => (
                      <tr
                        key={index}
                        className={`border-b border-[#FF66CC]/10 hover:bg-[#FF66CC]/10 transition-colors ${
                          index === 0 ? "bg-[#fcc700]/20" : index === 1 ? "bg-gray-500/20" : index === 2 ? "bg-orange-500/20" : ""
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {index === 0 && <span className="text-3xl">🥇</span>}
                            {index === 1 && <span className="text-3xl">🥈</span>}
                            {index === 2 && <span className="text-3xl">🥉</span>}
                            <span className="font-bold text-xl text-white">{index + 1}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-white text-lg">{entry.teamName}</td>
                        <td className="px-6 py-4 text-gray-300">{entry.leaderName}</td>
                        <td className="px-6 py-4 text-gray-400">{entry.leaderRollNumber}</td>
                        <td className="px-6 py-4 text-right">
                          <span 
                            className="inline-block px-4 py-2 font-bold text-lg"
                            style={{
                              background: 'linear-gradient(135deg, #FF66CC 0%, #C084FC 100%)',
                              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)',
                            }}
                          >
                            {entry.points}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => router.back()}
              className="px-8 py-3 bg-[#C084FC] text-black font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#FF66CC] hover:shadow-lg hover:shadow-[#FF66CC]/50"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)',
                fontFamily: 'var(--font-myfont), monospace'
              }}
            >
              ← Back
            </button>
          </div>
        </div>
      </div>

      {/* Ambient Glow Effects */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-[#FF66CC]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-[#C084FC]/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
}
