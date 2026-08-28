import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Typewriter from "../components/Typewriter";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

function ScrambleText({ text, delay = 0, className = "" }) {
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
        frame += 1 / 3; // controls resolve speed — lower = slower resolve
        if (frame >= text.length) {
          setDisplay(text);
          clearInterval(interval);
        }
      }, 30);
    }, delay);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, delay]);

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: delay / 1000 }}
    >
      {display}
    </motion.span>
  );
}

export default function Home() {
  return (
    <section className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-mono font-semibold tracking-tight text-neutral-100">
          <ScrambleText text="Kumar Ojaswi" delay={200} />
        </h1>
        <p
          className="text-emerald-400 font-mono text-sm sm:text-base reveal-line"
          style={{ animationDelay: "650ms" }}
        >
          <Typewriter
            text="Building and breaking things with code."
            delay={650}
            speed={40}
          />
        </p>
      </div>

      <p
        className="text-neutral-400 leading-relaxed text-sm sm:text-base reveal-line"
        style={{ animationDelay: "1100ms" }}
      >
        Exploring software, systems, and creative web engineering.
        <br />
        <span>
          This is where I document my projects, experiments, and writing.
        </span>
      </p>
    </section>
  );
}
