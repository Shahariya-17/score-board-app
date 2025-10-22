import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./components/Button";

const App = () => {
  const [teamName, setTeamName] = useState("Team A");
  const [opponentName, setOpponentName] = useState("Team B");
  const [target, setTarget] = useState(150);
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [commentary, setCommentary] = useState("");
  const [format, setFormat] = useState("T20");

  // Define total overs for each format
  const formatOvers = {
    T5: 5,
    T10: 10,
    T20: 20,
    ODI: 50,
  };

  const totalOvers = formatOvers[format];
  const totalBalls = totalOvers * 6;

  const overs = `${Math.floor(balls / 6)}.${balls % 6}`;
  const runRate = balls > 0 ? (runs / (balls / 6)).toFixed(2) : 0.0;
  const remainingRuns = target - runs;
  const remainingBalls = totalBalls - balls;
  const requiredRate =
    remainingRuns > 0 && remainingBalls > 0
      ? (remainingRuns / (remainingBalls / 6)).toFixed(2)
      : 0.0;

  // 🎯 Button Actions
  const addRun = (num, msg) => {
    if (wickets < 10 && balls < totalBalls) {
      setRuns((prev) => prev + num);
      setBalls((prev) => prev + 1);
      setCommentary(msg);
    }
  };

  const addWicket = () => {
    if (wickets < 10 && balls < totalBalls) {
      setWickets((prev) => prev + 1);
      setBalls((prev) => prev + 1);
      setCommentary("⚡ Wicket gone!");
    }
  };

  const addBall = () => {
    if (wickets < 10 && balls < totalBalls) {
      setBalls((prev) => prev + 1);
      setCommentary("⏱️ Dot ball...");
    }
  };

  const reset = () => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setCommentary("");
  };

  const resetMatch = () => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setTarget(150);
    setTeamName("Team A");
    setOpponentName("Team B");
    setCommentary("");
  };

  const matchStatus = () => {
    if (runs >= target) return `🏆 ${teamName} won the match!`;
    if (balls >= totalBalls || wickets === 10)
      return `🎯 ${opponentName} won by ${target - runs} runs`;
    return `Need ${remainingRuns} runs in ${remainingBalls} balls (RRR: ${requiredRate})`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-600 via-emerald-500 to-teal-400 text-white px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-white text-gray-900 shadow-2xl rounded-3xl p-8 w-full max-w-md text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-bold mb-6 text-green-700"
        >
          🏏 Cricket Scoreboard
        </motion.h1>

        {/* Match Format Selector */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select Match Format
          </label>
          <select
            value={format}
            onChange={(e) => {
              setFormat(e.target.value);
              reset();
            }}
            className="w-full px-4 py-2 border-2 border-green-500 rounded-xl text-center font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="T5">T5 (5 overs)</option>
            <option value="T10">T10 (10 overs)</option>
            <option value="T20">T20 (20 overs)</option>
            <option value="ODI">ODI (50 overs)</option>
          </select>
        </div>

        {/* Team Inputs */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="px-3 py-2 border-2 border-green-500 rounded-xl text-center font-semibold text-gray-800 focus:ring-2 focus:ring-green-400"
            placeholder="Team A Name"
          />
          <input
            type="text"
            value={opponentName}
            onChange={(e) => setOpponentName(e.target.value)}
            className="px-3 py-2 border-2 border-green-500 rounded-xl text-center font-semibold text-gray-800 focus:ring-2 focus:ring-green-400"
            placeholder="Opponent Team"
          />
        </div>

        {/* Target Input */}
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          className="w-full mb-6 px-4 py-2 border-2 border-green-500 rounded-xl text-center font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Set Target"
        />

        {/* Score Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${runs}-${wickets}-${balls}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <h2 className="text-5xl font-extrabold text-green-600 mb-2">
              {runs}/{wickets}
            </h2>
            <p className="text-lg text-gray-700 font-medium">
              Overs: {overs}/{totalOvers} &nbsp; | &nbsp; Run Rate: {runRate}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Live Commentary */}
        <motion.p
          key={commentary}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xl font-semibold text-gray-800 italic mb-4 min-h-[28px]"
        >
          {commentary}
        </motion.p>

        {/* Match Status */}
        <p className="text-lg font-medium text-green-700 mb-6 bg-green-100 py-2 rounded-xl">
          {matchStatus()}
        </p>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button label="+1" icon="⚡" onClick={() => addRun(1, "⚡ Quick single!")} color="bg-green-500 hover:bg-green-600" />
          <Button label="+2" icon="🚀" onClick={() => addRun(2, "🚀 Nice running between wickets!")} color="bg-lime-500 hover:bg-lime-600" />
          <Button label="+3" icon="🏃" onClick={() => addRun(3, "🏃 Brilliant running!")} color="bg-cyan-500 hover:bg-cyan-600" />
          <Button label="+4" icon="🔥" onClick={() => addRun(4, "🔥 Four through the covers!")} color="bg-blue-500 hover:bg-blue-600" />
          <Button label="+6" icon="💥" onClick={() => addRun(6, "💥 Massive Six!")} color="bg-indigo-500 hover:bg-indigo-600" />
          <Button label="Wicket" icon="⚡" onClick={addWicket} color="bg-red-500 hover:bg-red-600" />
          <Button label="Dot" icon="⏱️" onClick={addBall} color="bg-yellow-500 hover:bg-yellow-600 text-black" />
          <Button label="Reset" icon="♻️" onClick={reset} color="bg-gray-700 hover:bg-gray-800" />
          <Button label="New Match" icon="🏁" onClick={resetMatch} color="bg-black hover:bg-gray-900" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default App;
