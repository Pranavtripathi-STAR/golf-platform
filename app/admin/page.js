"use client";
import { useState } from "react";
import supabase from "../../lib/supabase";

export default function Admin() {
  const [draw, setDraw] = useState([]);
  const [results, setResults] = useState([]);

  // Generate 5 random numbers
  const generateDraw = () => {
    let numbers = [];
    while (numbers.length < 5) {
      let num = Math.floor(Math.random() * 45) + 1;
      if (!numbers.includes(num)) numbers.push(num);
    }
    return numbers;
  };

  const runDraw = async () => {
    const drawNumbers = generateDraw();
    setDraw(drawNumbers);

    // Get all users' scores
    const { data: scores } = await supabase.from("scores").select("*");

    let winners = [];

    // Group scores by user
    const userScoresMap = {};

    scores.forEach((s) => {
      if (!userScoresMap[s.user_id]) {
        userScoresMap[s.user_id] = [];
      }
      userScoresMap[s.user_id].push(s.score);
    });

    // Check matches
    for (let userId in userScoresMap) {
      let userScores = userScoresMap[userId];

      let matchCount = userScores.filter((num) =>
        drawNumbers.includes(num)
      ).length;

      if (matchCount >= 3) {
        const { data: userData } = await supabase
  .from("profiles")
  .select("email")
  .eq("id", userId)
  .single();

winners.push({
  email: userData?.email || userId,
  matchCount,
});
      }
    }

    setResults(winners);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Admin Panel</h1>

      <button
        className="bg-red-500 text-white px-4 py-2 mt-4"
        onClick={runDraw}
      >
        Run Draw
      </button>

      <div className="mt-6">
        <h2>Draw Numbers:</h2>
        <p>{draw.join(", ")}</p>
      </div>

      <div className="mt-6">
        <h2>Winners:</h2>
        {results.map((r, i) => (
          <p key={i}>
            User: {r.email} → Matches: {r.matchCount}
          </p>
        ))}
      </div>
    </div>
  );
}