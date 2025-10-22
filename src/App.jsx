import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./components/Button";

const App = () => {
  const [teamName, setTeamName] = useState("Team A");
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [commentary, setCommentary] = useState("");

  // ✅ Convert balls to overs (e.g., 17 balls = 2.5 overs)
  const overs = `${Math.floor(balls / 6)}.${balls % 6}`;
  const runRate = balls > 0 ? (runs / (balls / 6)).toFixed(2) : 0.0;

  // 🎯 Button Actions
  const addRun = (num, msg) => {
    setRuns(runs + num);
    setBalls(balls + 1);
    setCommentary(msg);
  };

  const addWicket = () => {
    if (wickets < 10) {
      setWickets(wickets + 1);
      setBalls(balls + 1);
      setCommentary("⚡ Wicket gone!");
    }
  };

  const addBall = () => {
    setBalls(balls + 1);
    setCommentary("⏱️ Dot ball...");
  };

  const reset = () => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setCommentary("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-600 via-emerald-500 to-teal-400 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-white text-gray-900 shadow-2xl rounded-3xl p-10 w-[420px] text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-bold mb-6 text-green-700"
        >
          🏏 Cricket Scoreboard
        </motion.h1>

        {/* Team Name Input */}
        <input
          type="text"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          className="w-full mb-6 px-4 py-2 border-2 border-green-500 rounded-xl text-center font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        {/* Score Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${runs}-${wickets}-${balls}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-5xl font-extrabold text-green-600 mb-2">
              {runs}/{wickets}
            </h2>
            <p className="text-lg text-gray-700 font-medium">
              Overs: {overs} &nbsp; | &nbsp; Run Rate: {runRate}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Live Commentary */}
        <motion.p
          key={commentary}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xl font-semibold text-gray-800 italic mb-6 min-h-[28px]"
        >
          {commentary}
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button label="+1 Run" onClick={() => addRun(1, "⚡ Quick single!")} color="bg-green-500 hover:bg-green-600" />
          <Button label="+4 Runs" onClick={() => addRun(4, "🔥 Four through the covers!")} color="bg-blue-500 hover:bg-blue-600" />
          <Button label="+6 Runs" onClick={() => addRun(6, "💥 Massive Six!")} color="bg-indigo-500 hover:bg-indigo-600" />
          <Button label="Wicket" onClick={addWicket} color="bg-red-500 hover:bg-red-600" />
          <Button label="Dot Ball" onClick={addBall} color="bg-yellow-500 hover:bg-yellow-600 text-black" />
          <Button label="Reset" onClick={reset} color="bg-gray-700 hover:bg-gray-800" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default App;
