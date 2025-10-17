"use client";
import { useState } from "react";
import { Download } from "lucide-react";

export const TeamsTable = ({ teams }) => {
  const [search, setSearch] = useState("");

  const filtered = teams.filter((t) =>
    t.teamName.toLowerCase().includes(search.toLowerCase()) ||
    t.members?.some((m) => m.name.toLowerCase().includes(search.toLowerCase()))
  );

  const exportCSV = () => {
    const headers = [
      "Team Name",
      "Leader Name",
      "Leader Phone",
      "Leader Roll Number",
      "Members",
    ];
    const rows = filtered.map((t) => [
      t.teamName,
      t.leaderName,
      t.leaderPhone,
      t.leaderRollNumber,
      t.members?.map((m) => m.name).join(", "),
    ]);

    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "teams.csv";
    link.click();
  };

  return (
    <div className="bg-white border-4 border-black rounded-lg shadow-[6px_6px_0_#000] p-6">
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search team or member..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-2 border-black px-4 py-2 rounded-lg w-1/2 shadow-[3px_3px_0_#000]"
        />
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-[#F8D210] text-black font-semibold px-4 py-2 border-2 border-black rounded hover:scale-[1.02] active:scale-[0.97] shadow-[4px_4px_0_#000]"
        >
          <Download size={16} /> Export CSV
        </button>
      </div>

      <table className="min-w-full border-4 border-black rounded-lg overflow-hidden">
        <thead className="bg-[#5A4FCF] text-white border-b-4 border-black">
          <tr>
            <th className="border-2 border-black px-4 py-2">Team Name</th>
            <th className="border-2 border-black px-4 py-2">Leader Name</th>
            <th className="border-2 border-black px-4 py-2">Contact</th>
            <th className="border-2 border-black px-4 py-2">Roll No</th>
            <th className="border-2 border-black px-4 py-2">Members</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="even:bg-[#f3f3f3]">
              <td className="border-2 border-black px-4 py-2">{t.teamName}</td>
              <td className="border-2 border-black px-4 py-2">{t.leaderName}</td>
              <td className="border-2 border-black px-4 py-2">{t.leaderPhone}</td>
              <td className="border-2 border-black px-4 py-2">{t.leaderRollNumber}</td>
              <td className="border-2 border-black px-4 py-2">
                {t.members?.map((m, i) => (
                  <div key={i}>{m.name}</div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
