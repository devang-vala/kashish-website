"use client";

import { useState, useEffect } from "react";

export default function AdminGamePage() {
  const [boys, setBoys] = useState([]);
  const [girls, setGirls] = useState([]);
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/set-match");
    const data = await res.json();
    setLoading(false);

    if (data.error) return alert(data.error);

    setBoys(data.boys);
    setGirls(data.girls);
    generatePairs(data.boys, data.girls);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const generatePairs = (b, g) => {
    if (!b.length || !g.length) {
      setPairs([]);
      return;
    }

    const shuffledGirls = [...g].sort(() => Math.random() - 0.5);
    const count = Math.min(b.length, shuffledGirls.length);

    const newPairs = [];
    for (let i = 0; i < count; i++) {
      newPairs.push({ male: b[i], female: shuffledGirls[i] });
    }

    setPairs(newPairs);
  };

  const randomizePairs = () => generatePairs(boys, girls);

  const handleSwap = (i1, i2, gender) => {
    if (gender === "Male") {
      const updated = [...boys];
      [updated[i1], updated[i2]] = [updated[i2], updated[i1]];
      setBoys(updated);
    } else {
      const updated = [...girls];
      [updated[i1], updated[i2]] = [updated[i2], updated[i1]];
      setGirls(updated);
    }
    generatePairs(boys, girls);
  };

  const handleSave = async () => {
    const validPairs = pairs
      .filter(p => p.male.selfImage && p.female.selfImage)
      .map(p => ({
        maleUid: p.male.uid,
        femaleUid: p.female.uid,
      }));

    if (validPairs.length === 0) return alert("No valid pairs to save");

    const res = await fetch("/api/admin/set-match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pairs: validPairs }),
    });

    const data = await res.json();
    if (data.success) alert("Pairs saved successfully");
    else alert("Error saving pairs");
  };

  if (loading) return <p>Loading...</p>;

  if (boys.length !== girls.length) {
    
    alert(`number of boys: ${boys.length} is not equal to ${girls.length}`)
    console.log(boys)
    console.log(girls);
  
    // return <p className="text-red-500">Number of boys and girls are not equal. Cannot pair. boys: {boys.length} girls: {girls.length}</p>;
  }

  console.log(pairs);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Game Dashboard</h1>
      <p className="mb-2">Total Boys: {boys.length}</p>
      <p className="mb-4">Total Girls: {girls.length}</p>

      <button
        onClick={randomizePairs}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
      >
        Randomize
      </button>

      <table className="min-w-full border border-gray-500">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-2 border">Boy</th>
            <th className="p-2 border">Girl</th>
          </tr>
        </thead>
        <tbody>
          {pairs.map((p, i) => (
            <tr key={i} className="border">
              <td className="border p-2 gap-3 items-center">
                <img src={p.male.selfImage} className="w-32 h-32 rounded-full" alt="boy" />
                <div>
                  <p>{p.male.displayName}</p>
                  <p className="text-xs text-blue-400">{p.male.uid}</p>
                  <p className="text-xs text-gray-400">{p.male.contact}</p>
                  <p className="text-xs text-gray-600">{p.female.email}</p>
                </div>
              </td>
              <td className="border p-2 gap-3 items-center">
                <img src={p.female.selfImage} className="w-32 h-32 rounded-full" alt="girl" />
                <div>
                  <p>{p.female.displayName}</p>
                  <p className="text-xs text-blue-400">{p.female.uid}</p>
                  <p className="text-xs text-gray-400">{p.female.contact}</p>
                  <p className="text-xs text-gray-600">{p.female.email}</p>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={handleSave}
        className="mt-6 bg-green-600 text-white px-6 py-2 rounded"
      >
        Done
      </button>
    </div>
  );
}
