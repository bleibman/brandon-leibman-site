import { useEffect, useState } from "react";
import { totalChars, visibleLines } from "../lib/typing";
import { useReducedMotion } from "../lib/useReducedMotion";

const MS_PER_CHAR = 35;

interface Props {
  lines: string[];
}

export default function Terminal({ lines }: Props) {
  const reducedMotion = useReducedMotion();
  const total = totalChars(lines);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setTyped((n) => {
        if (n >= total) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, MS_PER_CHAR);
    return () => window.clearInterval(id);
  }, [reducedMotion, total]);

  const shown = reducedMotion ? lines : visibleLines(lines, typed);
  const done = reducedMotion || typed >= total;

  return (
    <div className="terminal" role="img" aria-label={lines.join("\n")}>
      <div className="terminal-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <pre className="terminal-body" aria-hidden="true">
        {shown.map((line, i) => (
          <div key={i} className={line.startsWith("$") ? "prompt" : "output"}>
            {line}
            {!done && i === shown.length - 1 && <span className="cursor" />}
          </div>
        ))}
        {done && (
          <div className="prompt">
            $ <span className="cursor" />
          </div>
        )}
      </pre>
    </div>
  );
}
