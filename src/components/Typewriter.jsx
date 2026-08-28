import { motion } from "motion/react";
import { useState, useEffect } from "react";
function Typewriter({ text, delay = 0, speed = 40 }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplay(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, speed);
    }, delay);
    return () => clearTimeout(start);
  }, [text, delay, speed]);

  return (
    <span>
      {display}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-2 bg-emerald-400 ml-0.5"
      >
        {"\u00A0"}
      </motion.span>
    </span>
  );
}

export default Typewriter;
