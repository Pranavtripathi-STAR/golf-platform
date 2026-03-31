"use client";
import { useState, useEffect } from "react";
import supabase from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [score, setScore] = useState("");
  const [scores, setScores] = useState([]);
  const [user, setUser] = useState(null);

  // Get logged-in user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      fetchScores(data.user.id);
    };

    getUser();
  }, []);

  // Fetch scores
  const fetchScores = async (userId) => {
    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setScores(data || []);
  };

  // Add score (MAX 5 LOGIC)
  const addScore = async () => {
    if (!score) return alert("Enter score");

    if (scores.length >= 5) {
      // delete oldest
      await supabase
        .from("scores")
        .delete()
        .eq("id", scores[scores.length - 1].id);
    }

    await supabase.from("scores").insert({
      user_id: user.id,
      score: Number(score),
    });
    router.push("/admin");

    setScore("");
    fetchScores(user.id);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Add Score */}
      <div className="mt-6">
        <input
          className="border p-2"
          placeholder="Enter score (1-45)"
          onChange={(e) => setScore(e.target.value)}
          value={score}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 ml-2"
          onClick={addScore}
        >
          Add Score
        </button>
      </div>

      {/* Show Scores */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Your Scores</h2>
        <ul>
          {scores.map((s) => (
            <li key={s.id}>Score: {s.score}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}