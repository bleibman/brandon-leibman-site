import { useEffect, useRef, useState } from "react";
import { charsTypedAt, msPerChar, totalChars, visibleLines } from "../lib/typing";
import { useReducedMotion } from "../lib/useReducedMotion";

interface Props {
  lines: string[];
}

function Lines({ lines, cursor }: { lines: string[]; cursor: "typing" | "idle" | null }) {
  return (
    <>
      {lines.map((line, i) => (
        <div key={i} className={line.startsWith("$") ? "prompt" : "output"}>
          {line}
          {cursor === "typing" && i === lines.length - 1 && (
            <span className="cursor blinking" />
          )}
        </div>
      ))}
      {cursor !== "typing" && (
        <div className="prompt">
          $ {cursor === "idle" && <span className="cursor" />}
        </div>
      )}
    </>
  );
}

export default function Terminal({ lines }: Props) {
  const reducedMotion = useReducedMotion();
  const total = totalChars(lines);
  // Visitors who load the page with reduced motion start with the full transcript.
  const [typed, setTyped] = useState(() => (reducedMotion ? total : 0));
  // Progress kept across effect re-runs: toggling reduced motion resumes, never replays.
  const progress = useRef(typed);

  useEffect(() => {
    if (reducedMotion || progress.current >= total) return;
    const step = msPerChar(total);
    const start = performance.now() - progress.current * step; // resume, don't restart
    const id = window.setInterval(() => {
      const next = charsTypedAt(performance.now() - start, total);
      progress.current = next;
      setTyped(next);
      if (next >= total) window.clearInterval(id);
    }, step);
    return () => window.clearInterval(id);
  }, [reducedMotion, total]);

  const done = reducedMotion || typed >= total;
  const shown = done ? lines : visibleLines(lines, typed);

  return (
    <div className="terminal" role="img" aria-label={lines.join("\n")}>
      <div className="terminal-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <pre className="terminal-body" aria-hidden="true">
        {/* Invisible full transcript reserves the final height so nothing below shifts. */}
        <div className="terminal-layer terminal-ghost">
          <Lines lines={lines} cursor={null} />
        </div>
        <div className="terminal-layer">
          <Lines lines={shown} cursor={done ? "idle" : "typing"} />
        </div>
      </pre>
    </div>
  );
}
