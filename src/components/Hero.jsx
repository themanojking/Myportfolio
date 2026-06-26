import { useEffect, useRef, useState } from "react";
import { Download, ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "../data";

const PROMPT_LINES = [
  { type: "command", text: "whoami" },
  { type: "output", text: profile.name },
  { type: "command", text: "cat role.txt" },
  { type: "output", text: profile.role },
  { type: "command", text: "echo $STATUS" },
  { type: "output", text: profile.tagline, accent: true },
];

function useTypedLines(lines, { charDelay = 18, lineGap = 380, startDelay = 350 } = {}) {
  const [rendered, setRendered] = useState(() => lines.map((l) => ({ ...l, text: "" })));
  const [done, setDone] = useState(false);
  const [typingIndex, setTypingIndex] = useState(-1);
  const prefersReduced = useRef(
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (prefersReduced.current) {
      setRendered(lines.map((l) => ({ ...l })));
      setDone(true);
      return;
    }

    let cancelled = false;
    const out = lines.map((l) => ({ ...l, text: "" }));

    async function run() {
      await new Promise((r) => setTimeout(r, startDelay));
      for (let i = 0; i < lines.length; i++) {
        if (cancelled) return;
        const full = lines[i].text;
        if (lines[i].type === "command") {
          setTypingIndex(i);
          for (let c = 1; c <= full.length; c++) {
            if (cancelled) return;
            out[i] = { ...out[i], text: full.slice(0, c) };
            setRendered(out.map((l) => ({ ...l })));
            await new Promise((r) => setTimeout(r, charDelay));
          }
          setTypingIndex(-1);
        } else {
          out[i] = { ...out[i], text: full };
          setRendered(out.map((l) => ({ ...l })));
        }
        await new Promise((r) => setTimeout(r, lineGap));
      }
      if (!cancelled) setDone(true);
    }
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { rendered, done, typingIndex };
}

export default function Hero() {
  const { rendered, done, typingIndex } = useTypedLines(PROMPT_LINES);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 bg-grid overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-cyan) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div>
          <p className="font-mono text-xs sm:text-sm text-cyan mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
            available for new opportunities
          </p>

          {/* Terminal window — signature element */}
          <div className="rounded-xl border border-border bg-surface shadow-2xl shadow-black/40 overflow-hidden max-w-xl">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-surface-2 border-b border-border">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ec6a5e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f4bf4f]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#61c454]" />
              <span className="ml-3 text-xs font-mono text-text-dim">bash — intro.sh</span>
            </div>
            <div className="p-5 sm:p-6 font-mono text-sm sm:text-[15px] leading-relaxed min-h-[230px]">
              {rendered.map((line, i) => (
                <div key={i} className="mb-1.5">
                  {line.type === "command" ? (
                    <div className="flex gap-2">
                      <span className="text-cyan select-none">$</span>
                      <span className="text-text-bright">{line.text}</span>
                      {typingIndex === i && <span className="cursor-blink text-cyan">▍</span>}
                    </div>
                  ) : (
                    <div
                      className={`pl-4 ${
                        line.accent ? "text-amber" : "text-text"
                      } ${line.text ? "" : "h-0"}`}
                    >
                      {line.text}
                    </div>
                  )}
                </div>
              ))}
              {done && (
                <div className="flex gap-2 mt-2">
                  <span className="text-cyan select-none">$</span>
                  <span className="cursor-blink text-text-bright">▍</span>
                </div>
              )}
            </div>
          </div>

          <h1 className="mt-8 font-mono font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-text-bright leading-[1.15] text-glow">
            Building software that
            <br />
            <span className="text-cyan">ships, scales, and</span> doesn't break.
          </h1>

          <p className="mt-5 text-base sm:text-lg max-w-lg">
            {profile.role} based in {profile.location}. I turn product specs into
            production code — and actually enjoy the debugging part.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeFile}
              download
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-cyan text-bg font-mono text-sm font-semibold hover:bg-amber transition-colors"
            >
              <Download size={16} strokeWidth={2.5} />
              download resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border text-text-bright font-mono text-sm hover:border-cyan hover:text-cyan transition-colors"
            >
              get in touch
            </a>
            <div className="flex items-center gap-1 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-3 text-text-dim hover:text-cyan transition-colors"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-3 text-text-dim hover:text-cyan transition-colors"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Decorative code panel, hidden on small screens */}
        <div className="hidden lg:block">
          <CodePanel />
        </div>
      </div>

      <a
        href="#skills"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-dim hover:text-cyan transition-colors animate-bounce"
        aria-label="Scroll to skills section"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}

function CodePanel() {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 font-mono text-[13px] leading-relaxed shadow-2xl shadow-black/30 -rotate-1">
      <pre className="overflow-x-auto">
        <code>
          <span className="text-magenta">const</span> <span className="text-text-bright">developer</span> = {"{"}
          {"\n"}  <span className="text-cyan">name</span>: <span className="text-green">"{profile.name}"</span>,
          {"\n"}  <span className="text-cyan">stack</span>: [<span className="text-green">"React"</span>, <span className="text-green">"Node"</span>, <span className="text-green">"PostgreSQL"</span>],
          {"\n"}  <span className="text-cyan">focus</span>: <span className="text-green">"shipping real products"</span>,
          {"\n"}  <span className="text-cyan">debugStrategy</span>: <span className="text-green">"console.log everything"</span>,
          {"\n"}  <span className="text-cyan">available</span>: <span className="text-amber">true</span>,
          {"\n"}{"}"};
        </code>
      </pre>
    </div>
  );
}
