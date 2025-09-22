import React, { useState } from "react";
import "./styles.css";

function App() {
  const [result, setResult] = useState(null);
  const [game, setGame] = useState("classic");

  const spin = async () => {
    try {
      const res = await fetch(`/api/spin?game=${game}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app">
      <h1>🎰 Casino Slots</h1>
      <p>Select a game and spin the reels!</p>

      <select value={game} onChange={(e) => setGame(e.target.value)}>
        <option value="classic">Classic</option>
        <option value="fruit">Fruit</option>
        <option value="luxury">Luxury</option>
      </select>

      <button onClick={spin}>Spin</button>

      {result && (
        <div className="result">
          <h2>Result: {result.reels.join(" | ")}</h2>
          <p>{result.win ? "🎉 You Win!" : "😢 Try Again!"}</p>
        </div>
      )}
    </div>
  );
}

export default App;