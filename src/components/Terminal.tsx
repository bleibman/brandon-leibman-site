import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import type { Profile } from "../data/profile";
import { HINT, inputLimit, runCommand, type OutputLine } from "../lib/commands";
import { historyStep, type HistoryState } from "../lib/history";
import type { TabId } from "../lib/tabs";
import { charsTypedAt, msPerChar, totalChars, visibleLines } from "../lib/typing";
import { useReducedMotion } from "../lib/useReducedMotion";

/** Oldest lines are dropped beyond this, so the transcript can't grow forever. */
const MAX_ENTRIES = 300;

interface Entry {
  id: number;
  text: string;
  kind: "prompt" | OutputLine["kind"];
  href?: string;
}

interface Props {
  profile: Profile;
  onNavigate: (tab: TabId) => void;
  /** False while its tab is hidden: the intro waits, and scrolling resumes when shown. */
  visible: boolean;
}

function EntryLine({ entry }: { entry: Entry }) {
  if (entry.href) {
    const external = !entry.href.startsWith("mailto:");
    return (
      <div className={entry.kind}>
        <a href={entry.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {entry.text}
        </a>
      </div>
    );
  }
  return <div className={entry.kind}>{entry.text}</div>;
}

export default function Terminal({ profile, onNavigate, visible }: Props) {
  const intro = profile.terminalLines;
  const reducedMotion = useReducedMotion();
  const total = totalChars(intro);

  // Visitors who load the page with reduced motion start with the full intro.
  const [typed, setTyped] = useState(() => (reducedMotion ? total : 0));
  // Progress kept across effect re-runs: toggling reduced motion resumes, never replays.
  const progress = useRef(typed);

  const [introCleared, setIntroCleared] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [browse, setBrowse] = useState<HistoryState>({ index: 0, draft: "" });
  const nextId = useRef(0);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Once reduced motion has revealed the whole intro, it counts as finished for good,
  // so switching the setting back off can't hide the prompt again.
  // (Adjusting state during render is React's recommended pattern for this.)
  if (reducedMotion && typed < total) setTyped(total);

  useEffect(() => {
    if (reducedMotion) {
      progress.current = total;
      return;
    }
    if (!visible || progress.current >= total) return;
    const step = msPerChar(total);
    const start = performance.now() - progress.current * step; // resume, don't restart
    const id = window.setInterval(() => {
      const next = charsTypedAt(performance.now() - start, total);
      progress.current = next;
      setTyped(next);
      if (next >= total) window.clearInterval(id);
    }, step);
    return () => window.clearInterval(id);
  }, [reducedMotion, total, visible]);

  // Keep the newest output in view (re-run when shown: hidden elements can't scroll).
  useEffect(() => {
    const body = bodyRef.current;
    if (body && visible) body.scrollTop = body.scrollHeight;
  }, [typed, entries, introCleared, visible]);

  const introDone = reducedMotion || typed >= total;
  const introShown = introDone ? intro : visibleLines(intro, typed);

  function submit(event: FormEvent) {
    event.preventDefault();
    const command = input;
    const result = runCommand(command, profile);
    const toEntries = (lines: OutputLine[]): Entry[] =>
      lines.map((line) => ({ ...line, id: nextId.current++ }));

    if (result.clear) {
      setIntroCleared(true);
      setEntries(toEntries(result.lines));
    } else {
      const echo: Entry = { id: nextId.current++, kind: "prompt", text: `$ ${command}` };
      const output = toEntries(result.lines);
      setEntries((prev) => [...prev, echo, ...output].slice(-MAX_ENTRIES));
    }

    const trimmed = command.trim();
    const nextHistory =
      trimmed && history[history.length - 1] !== trimmed ? [...history, trimmed] : history;
    setHistory(nextHistory);
    setBrowse({ index: nextHistory.length, draft: "" });
    setInput("");

    if (result.navigate) onNavigate(result.navigate);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = historyStep(history, browse, input, event.key === "ArrowUp" ? "up" : "down");
    setBrowse({ index: step.index, draft: step.draft });
    setInput(step.value);
  }

  // Clicking the prompt line or empty space focuses the prompt. Clicks on output are
  // left alone, so links keep focus and selecting text doesn't jump the view.
  function focusPrompt(event: MouseEvent) {
    const onPromptLine =
      event.target instanceof Element && event.target.closest(".terminal-input") !== null;
    if (event.target !== event.currentTarget && !onPromptLine) return;
    inputRef.current?.focus();
  }

  return (
    <div className="terminal">
      <div className="terminal-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {/* Focusable so keyboard users can scroll long output with the arrow keys. */}
      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={focusPrompt}
        tabIndex={0}
        role="region"
        aria-label="Terminal"
      >
        <div role="log" aria-live="polite" aria-busy={!introDone} aria-label="Terminal output">
          {!introCleared && (
            <>
              {introShown.map((line, i) => (
                <div key={`intro-${i}`} className={line.startsWith("$") ? "prompt" : "output"}>
                  {line}
                  {!introDone && i === introShown.length - 1 && (
                    <span className="cursor blinking" aria-hidden="true" />
                  )}
                </div>
              ))}
              {introDone && <div className="muted">{HINT}</div>}
            </>
          )}
          {entries.map((entry) => (
            <EntryLine key={entry.id} entry={entry} />
          ))}
        </div>
        {introDone && (
          <form className="terminal-input" onSubmit={submit}>
            <label htmlFor="terminal-command" className="sr-only">
              Terminal command
            </label>
            <span className="prompt" aria-hidden="true">
              $
            </span>
            <input
              id="terminal-command"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              maxLength={inputLimit(intro)}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="help"
            />
          </form>
        )}
      </div>
    </div>
  );
}
