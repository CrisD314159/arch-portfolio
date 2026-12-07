import React from "react";
import { motion } from "framer-motion";

export const Button = ({ children, onClick, href, className }) => {
  const base = "bg-gold text-black font-bold py-2 px-4 rounded transition-colors duration-200";
  const content = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${base} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }
  return content;
};

export default Button;
