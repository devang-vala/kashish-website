"use client";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebaseClient";

export default function SeeMatchPage() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const user = auth.currentUser;
                if (!user) {
                    setError("Not authenticated");
                    setLoading(false);
                    return;
                }

                const token = await user.getIdToken();
                const res = await fetch("/api/admin/get-matches", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await res.json();
                if (data.success) {
                    setMatches(data.matches);
                } else {
                    setError(data.message || "Failed to fetch matches");
                }
            } catch (err) {
                console.error("Error fetching matches:", err);
                setError("Error loading matches data");
            } finally {
                setLoading(false);
            }
        };

        fetchMatches();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-xl">Loading matches...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-red-500 text-xl">{error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Matched Pairs</h1>
                    <p className="text-gray-600">View all matched pairs from the game</p>
                </div>

                {/* Stats */}
                <div className="bg-white p-6 rounded-lg shadow mb-6">
                    <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Matches</h3>
                    <p className="text-3xl font-bold text-purple-600">{matches.length}</p>
                </div>

                {/* Matches Grid */}
                {matches.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
                        No matches found yet
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8">
                        {matches.map((match, index) => (
                            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-bold text-gray-800">Match #{index + 1}</h3>
                                    <span className="text-3xl">💕</span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Male Participant */}
                                    <div className="border-2 border-blue-500 rounded-lg p-4">
                                        <div className="text-center mb-3">
                                            <span className="inline-block bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                                Male Participant
                                            </span>
                                        </div>

                                        {match.male.selfImage && (
                                            <div className="mb-4">
                                                <img
                                                    src={match.male.selfImage}
                                                    alt={match.male.name}
                                                    className="w-full h-64 object-cover border-4 border-blue-300"
                                                />
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Name</p>
                                                <p className="text-lg font-bold text-gray-900">{match.male.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Roll Number</p>
                                                <p className="text-md font-semibold text-gray-700">{match.male.rollNumber}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Email</p>
                                                <p className="text-sm text-gray-600">{match.male.email}</p>
                                            </div>
                                        </div>

                                        {match.male.matchedImage && (
                                            <div className="mt-4">
                                                <p className="text-xs text-gray-500 uppercase mb-2">Matched Image</p>
                                                <img
                                                    src={match.male.matchedImage}
                                                    alt="Male's matched"
                                                    className="w-full h-48 object-cover border-2 border-pink-300"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Female Participant */}
                                    <div className="border-2 border-pink-500 rounded-lg p-4">
                                        <div className="text-center mb-3">
                                            <span className="inline-block bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                                Female Participant
                                            </span>
                                        </div>

                                        {match.female.selfImage && (
                                            <div className="mb-4">
                                                <img
                                                    src={match.female.selfImage}
                                                    alt={match.female.name}
                                                    className="w-full h-64 object-cover border-4 border-pink-300"
                                                />
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Name</p>
                                                <p className="text-lg font-bold text-gray-900">{match.female.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Roll Number</p>
                                                <p className="text-md font-semibold text-gray-700">{match.female.rollNumber}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Email</p>
                                                <p className="text-sm text-gray-600">{match.female.email}</p>
                                            </div>
                                        </div>

                                        {match.female.matchedImage && (
                                            <div className="mt-4">
                                                <p className="text-xs text-gray-500 uppercase mb-2">Matched Image</p>
                                                <img
                                                    src={match.female.matchedImage}
                                                    alt="Female's matched"
                                                    className="w-full h-48 object-cover border-2 border-blue-300"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
