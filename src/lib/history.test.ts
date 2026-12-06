import { describe, expect, it } from "vitest";
import { historyStep } from "./history";

const history = ["help", "skills", "cd projects"];
const fresh = { index: 3, draft: "" };

describe("historyStep", () => {
  it("up from the typing line shows the most recent command", () => {
    expect(historyStep(history, fresh, "", "up")).toMatchObject({ index: 2, value: "cd projects" });
  });

  it("stops at the oldest command", () => {
    expect(historyStep(history, { index: 0, draft: "" }, "help", "up")).toMatchObject({
      index: 0,
      value: "help",
    });
  });

  it("down past the newest command returns to the typing line", () => {
    expect(historyStep(history, { index: 2, draft: "" }, "cd projects", "down")).toMatchObject({
      index: 3,
      value: "",
    });
  });

  it("keeps an unsent draft: up, then down, brings it back", () => {
    const up = historyStep(history, fresh, "proj", "up");
    expect(up.value).toBe("cd projects");
    const down = historyStep(history, up, up.value, "down");
    expect(down).toMatchObject({ index: 3, value: "proj" });
  });

  it("keeps the draft through several steps", () => {
    let s = historyStep(history, fresh, "abc", "up");
    s = historyStep(history, s, s.value, "up");
    s = historyStep(history, s, s.value, "down");
    s = historyStep(history, s, s.value, "down");
    expect(s.value).toBe("abc");
  });

  it("down on the typing line leaves the draft alone", () => {
    expect(historyStep(history, fresh, "abc", "down")).toMatchObject({ index: 3, value: "abc" });
  });

  it("with no history, arrows leave the input alone", () => {
    expect(historyStep([], { index: 0, draft: "" }, "typed", "up").value).toBe("typed");
    expect(historyStep([], { index: 0, draft: "" }, "typed", "down").value).toBe("typed");
  });
});
