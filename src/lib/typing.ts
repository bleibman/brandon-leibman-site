/** Total number of characters across all lines (newlines not counted). */
export function totalChars(lines: string[]): number {
  return lines.reduce((sum, line) => sum + line.length, 0);
}

/**
 * Given the full list of terminal lines and how many characters have been
 * "typed" so far, return the lines as they should currently appear.
 * Fully typed lines are returned whole; the line being typed is cut off;
 * lines not yet reached are omitted.
 */
export function visibleLines(lines: string[], typed: number): string[] {
  const out: string[] = [];
  let remaining = Math.max(0, typed);

  for (const line of lines) {
    if (remaining >= line.length) {
      out.push(line);
      remaining -= line.length;
      continue;
    }
    if (remaining > 0) out.push(line.slice(0, remaining));
    break;
  }
  return out;
}

/** Longest the typing animation may run, so motion stops within 5 seconds (WCAG 2.2.2). */
export const MAX_TYPING_MS = 4000;
const DEFAULT_MS_PER_CHAR = 35;

/** Delay between characters: normally 35ms, faster for long transcripts. */
export function msPerChar(total: number): number {
  if (total <= 0) return DEFAULT_MS_PER_CHAR;
  return Math.min(DEFAULT_MS_PER_CHAR, MAX_TYPING_MS / total);
}

/**
 * How many characters should be visible after `elapsedMs`, based on wall-clock
 * time rather than timer ticks, so throttled timers (e.g. background tabs)
 * still finish by the cap.
 */
export function charsTypedAt(elapsedMs: number, total: number): number {
  if (total <= 0) return 0;
  const step = msPerChar(total);
  if (elapsedMs >= step * total) return total;
  return Math.max(0, Math.floor(elapsedMs / step));
}
