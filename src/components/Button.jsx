import React from "react";
import { motion } from "framer-motion";

const Button = ({ label, onClick, color = "bg-green-500 hover:bg-green-600", icon, disabled = false }) => {
  const isLightColor = color?.includes("yellow") || color?.includes("lime");

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.08, rotate: 0.5, boxShadow: "0 0 12px rgba(0,0,0,0.15)" } : {}}
      whileTap={!disabled ? { scale: 0.92 } : {}}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 
        ${color} ${isLightColor ? "text-gray-900" : "text-white"} 
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} 
        shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-400`}
    >
      {/* Optional Icon/Emoji */}
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </motion.button>
  );
};

export default Button;
