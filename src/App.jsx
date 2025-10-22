import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./components/Button";

const App = () => {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [overs, setOvers] = useState(0);

  const addRun = (num) => setRuns(runs + num);
  const addWicket = () => {
    if (wickets < 10) setWickets(wickets + 1);
  };
  const addOver = () => setOvers(overs + 1);
  const reset = () => {
    setRuns(0);
    setWickets(0);
    setOvers(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-white text-gray-900 shadow-2xl rounded-2xl p-10 w-[400px] text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-bold mb-6"
        >
          🏏 Cricket Scoreboard
        </motion.h1>

        {/* Animated Score */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${runs}-${wickets}-${overs}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-5xl font-extrabold text-green-600 mb-2">
              {runs}/{wickets}
            </h2>
            <p className="text-lg text-gray-700">Overs: {overs}.0</p>
          </motion.div>
        </AnimatePresence>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Button label="+1 Run" onClick={() => addRun(1)} color="bg-green-500 hover:bg-green-600" />
          <Button label="+4 Runs" onClick={() => addRun(4)} color="bg-blue-500 hover:bg-blue-600" />
          <Button label="+6 Runs" onClick={() => addRun(6)} color="bg-indigo-500 hover:bg-indigo-600" />
          <Button label="Wicket" onClick={addWicket} color="bg-red-500 hover:bg-red-600" />
          <Button label="+1 Over" onClick={addOver} color="bg-yellow-500 hover:bg-yellow-600 text-black" />
          <Button label="Reset" onClick={reset} color="bg-gray-700 hover:bg-gray-800" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default App;
