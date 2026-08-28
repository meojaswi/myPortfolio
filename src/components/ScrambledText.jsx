import { motion } from "motion/react";
import { useState, useEffect } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

function ScrambleText({ text, delay = 0 }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              if (i < frame) return text[i];
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join(""),
        );
        frame += 1 / 3; // controls resolve speed
        if (frame >= text.length) clearInterval(interval);
      }, 30);
    }, delay);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, delay]);

  return <span>{display}</span>;
}

export default ScrambleText;
