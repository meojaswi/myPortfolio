export default function Home() {
  return (
    <section className="space-y-6 max-w-2xl">
      <div className="space-y-2">
        <h1
          className="text-3xl sm:text-4xl font-mono font-semibold tracking-tight text-neutral-100 reveal-line"
          style={{ animationDelay: "200ms" }}
        >
          Kumar Ojaswi
        </h1>
        <p
          className="text-emerald-400 font-mono text-sm sm:text-base reveal-line"
          style={{ animationDelay: "650ms" }}
        >
          Building and breaking things with code.
        </p>
      </div>

      <p
        className="text-neutral-400 leading-relaxed text-sm sm:text-base reveal-line"
        style={{ animationDelay: "1100ms" }}
      >
        CSE student exploring software, systems, and creative web engineering.
        This is where I document my projects, experiments, and writing.
      </p>
    </section>
  );
}
