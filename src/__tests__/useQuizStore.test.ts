import { describe, it, expect, beforeEach } from "vitest";
import { useQuizStore } from "../store/useQuizStore";

describe("useQuizStore Persistence & Navigation", () => {
  beforeEach(() => {
    useQuizStore.getState().reset();
    localStorage.clear();
  });

  it("navigates next and back correctly", () => {
    // Current question is q_gender
    expect(useQuizStore.getState().currentQuestionId).toBe("q_gender");

    useQuizStore.getState().setAnswer("q_gender", "male");
    useQuizStore.getState().goNext();

    expect(useQuizStore.getState().currentQuestionId).toBe("q_stress");
    expect(useQuizStore.getState().history).toEqual(["q_gender"]);

    useQuizStore.getState().goBack();
    expect(useQuizStore.getState().currentQuestionId).toBe("q_gender");
    expect(useQuizStore.getState().history).toEqual([]);
  });

  it("persists state", () => {
    useQuizStore.getState().setAnswer("q_gender", "female");

    // Simulate rehydration or fetching from storage since we used persist
    const stored = JSON.parse(
      localStorage.getItem("traya-quiz-storage") || "{}",
    );
    expect(stored.state.answers).toEqual({ q_gender: "female" });
  });
});
