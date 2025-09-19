import React, { useState, useEffect } from "react";
import "./App.css";

export default function KidsMathApp() {
  const [screen, setScreen] = useState("menu");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [stars, setStars] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [question, setQuestion] = useState({});
  const [input, setInput] = useState("");
  const [achievements, setAchievements] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");
  const [gameHistory, setGameHistory] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [problemsSolved, setProblemsSolved] = useState(0);

  // Generate math problem
  const generateProblem = () => {
    let max = difficulty === "easy" ? 10 : difficulty === "medium" ? 50 : 100;
    let a = Math.floor(Math.random() * max) + 1;
    let b = Math.floor(Math.random() * max) + 1;
    let operations = ["+", "-", "*"];
    let op = operations[Math.floor(Math.random() * operations.length)];
    let answer = eval(`${a} ${op} ${b}`);
    setQuestion({ a, b, op, answer });
  };

  // Start game
  const startGame = () => {
    setScreen("game");
    setScore(0);
    setStreak(0);
    setStars(0);
    setTimeLeft(30);
    setInput("");
    setAchievements([]);
    setStartTime(Date.now());
    setTotalTime(0);
    setProblemsSolved(0);
    generateProblem();
  };

  // Submit answer
  const submitAnswer = () => {
    if (parseInt(input) === question.answer) {
      setScore(score + 10);
      setStreak(streak + 1);
      setProblemsSolved(problemsSolved + 1);

      if ((streak + 1) % 3 === 0) {
        setStars(stars + 1);
        setAchievements([...achievements, "🔥 3 in a row!"]);
      }
      if (score + 10 >= 50 && !achievements.includes("⭐ Score 50!")) {
        setAchievements([...achievements, "⭐ Score 50!"]);
      }
    } else {
      setStreak(0);
    }
    setInput("");
    generateProblem();
  };

  // Timer
  useEffect(() => {
    if (screen === "game" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && screen === "game") {
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;
      setTotalTime(duration);
      setGameHistory([
        ...gameHistory,
        {
          score,
          streak,
          stars,
          duration,
          problemsSolved,
        },
      ]);
      setScreen("results");
    }
  }, [timeLeft, screen]);

  // Handle Enter key
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter" && screen === "game") {
        submitAnswer();
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  });

  return (
    <div className="app-container">
      {screen === "menu" && (
        <div className="menu-screen">
          <h1>🎮 Kids Math App</h1>
          <button onClick={startGame}>▶️ Start Game</button>
          <button onClick={() => setScreen("settings")}>⚙️ Settings</button>
          <button onClick={() => setScreen("results")}>📊 Results</button>
        </div>
      )}

      {screen === "game" && (
        <div className="game-screen">
          <div className="stats">
            <p>⏰ Time: {timeLeft}s</p>
            <p>🏆 Score: {score}</p>
            <p>🔥 Streak: {streak}</p>
            <p>⭐ Stars: {stars}</p>
          </div>
          <div className="question">
            <h2>
              {question.a} {question.op} {question.b} = ?
            </h2>
          </div>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Your answer"
          />
          <button onClick={submitAnswer}>Submit</button>
        </div>
      )}

      {screen === "results" && (
        <div className="results-screen">
          <h2>📊 Results</h2>
          {gameHistory.length > 0 ? (
            <div>
              {gameHistory.map((game, index) => (
                <div key={index} className="result-card">
                  <p>🏆 Score: {game.score}</p>
                  <p>🔥 Max Streak: {game.streak}</p>
                  <p>⭐ Stars: {game.stars}</p>
                  <p>⏱️ Time: {game.duration}s</p>
                  <p>🧮 Problems: {game.problemsSolved}</p>
                  <p>
                    ⚡ Avg Speed:{" "}
                    {game.problemsSolved > 0
                      ? (game.duration / game.problemsSolved).toFixed(2)
                      : 0}{" "}
                    s/problem
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p>No games played yet.</p>
          )}
          <button onClick={() => setScreen("menu")}>⬅️ Back to Menu</button>
        </div>
      )}

      {screen === "settings" && (
        <div className="settings-screen">
          <h2>⚙️ Settings</h2>
          <label>
            Difficulty:
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="easy">Easy (1-10)</option>
              <option value="medium">Medium (1-50)</option>
              <option value="hard">Hard (1-100)</option>
            </select>
          </label>
          <button onClick={() => setScreen("menu")}>⬅️ Back to Menu</button>
        </div>
      )}
    </div>
  );
}
