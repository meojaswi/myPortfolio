import { useEffect, useState } from "react";

const lines = [
  { text: "hello world!", prefix: ">" },
  { text: "I'm Kumar Ojaswi.", prefix: ">", isHeading: true },
  { text: "Building and breaking things with code.", prefix: ">" },
  { text: "This is where I keep my projects and writing.", prefix: "~" },
];

export default function Intro() {
  const hasSeenIntro =
    typeof window !== "undefined" &&
    Boolean(sessionStorage.getItem("hasSeenIntro"));

  const [lineIndex, setLineIndex] = useState(hasSeenIntro ? lines.length : 0);
  const [text, setText] = useState("");
  const [isDone, setIsDone] = useState(hasSeenIntro);

  useEffect(() => {
    if (hasSeenIntro) return;

    if (lineIndex >= lines.length) {
      setIsDone(true);
      sessionStorage.setItem("hasSeenIntro", "true");
      return;
    }

    const currentLine = lines[lineIndex].text;

    if (text.length < currentLine.length) {
      const timeout = setTimeout(() => {
        setText(currentLine.slice(0, text.length + 1));
      }, 45);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setText("");
    }, 600);

    return () => clearTimeout(timeout);
  }, [text, lineIndex, hasSeenIntro]);

  return (
    <div className="font-mono bg-neutral-900/40 border border-neutral-800 rounded-xl p-5 md:p-6 shadow-xl backdrop-blur-sm">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 pb-4 mb-4 border-b border-neutral-800/80">
        <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
        <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
        <span className="text-xs text-neutral-500 ml-2 select-none">
          ojaswi@portfolio:~
        </span>
      </div>

      {/* Terminal Body */}
      <div className="space-y-2 text-sm md:text-base leading-relaxed">
        {/* Completed lines */}
        {lines.slice(0, lineIndex).map((item, index) => (
          <div key={index} className="flex items-start gap-2.5">
            <span className="text-emerald-400 select-none font-semibold">
              {item.prefix}
            </span>
            <span
              className={
                item.isHeading
                  ? "text-neutral-100 font-semibold text-base md:text-lg"
                  : "text-neutral-300"
              }
            >
              {item.text}
            </span>
          </div>
        ))}

        {/* Current typing line */}
        {!isDone && (
          <div className="flex items-start gap-2.5">
            <span className="text-emerald-400 select-none font-semibold">
              {lines[lineIndex]?.prefix}
            </span>
            <span
              className={
                lines[lineIndex]?.isHeading
                  ? "text-neutral-100 font-semibold text-base md:text-lg"
                  : "text-neutral-300"
              }
            >
              {text}
              <span className="inline-block w-2 h-4 ml-1 bg-emerald-400 animate-pulse align-middle" />
            </span>
          </div>
        )}

        {/* Idle blinking cursor when typing is done */}
        {isDone && (
          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-emerald-400 select-none font-semibold">
              &gt;
            </span>
            <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse align-middle" />
          </div>
        )}
      </div>
    </div>
  );
}
