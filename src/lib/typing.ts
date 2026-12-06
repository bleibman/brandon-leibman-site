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
