export interface HistoryState {
  /** Position in history; `history.length` means "the line being typed". */
  index: number;
  /** What the visitor had typed before browsing history, restored when they come back. */
  draft: string;
}

/**
 * Up/down-arrow command history, like a real shell. Returns the new state and
 * the text the input should show.
 */
export function historyStep(
  history: string[],
  state: HistoryState,
  current: string,
  direction: "up" | "down",
): HistoryState & { value: string } {
  // Nothing to browse: leave whatever is typed alone.
  if (history.length === 0) return { ...state, value: current };

  const leavingDraftLine = state.index === history.length;
  const draft = leavingDraftLine ? current : state.draft;
  const index =
    direction === "up"
      ? Math.max(0, state.index - 1)
      : Math.min(history.length, state.index + 1);
  const value = index === history.length ? draft : history[index];
  return { index, draft, value };
}
