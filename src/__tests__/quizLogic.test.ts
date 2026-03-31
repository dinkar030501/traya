import { describe, it, expect } from "vitest";
import { evaluateConditions, computeNextQuestion } from "../lib/quizLogic";
import { QuestionNode } from "../schema/engine";

describe("quizLogic", () => {
  it("evaluateConditions requiresAnyTag", () => {
    const conditions = { requiresAnyTag: ["high_stress", "low_stress"] };
    // Should be false if tags has none
    expect(evaluateConditions(conditions, new Set(["other_tag"]))).toBe(false);
    // Should be true if tags has one
    expect(evaluateConditions(conditions, new Set(["high_stress"]))).toBe(true);
  });

  it("computes next question correctly skipping conditionally", () => {
    const questions: QuestionNode[] = [
      {
        id: "q1",
        type: "single-choice",
        title: "Q1",
        options: [{ id: "1", label: "1", value: "1", tags: ["t1"] }],
      },
      {
        id: "q2",
        type: "single-choice",
        title: "Q2",
        conditions: { requiresAnyTag: ["t1"] },
      },
      {
        id: "q3",
        type: "single-choice",
        title: "Q3",
        conditions: { requiresAnyTag: ["t2"] },
      },
      { id: "q4", type: "single-choice", title: "Q4", type: "single-choice" },
    ];

    // If answer to q1 is '1', t1 is tagged.
    const answers = { q1: "1" };
    const nextQ = computeNextQuestion(0, answers, questions);
    expect(nextQ?.id).toBe("q2");

    // If answer to q1 is something else without tags, t1 is NOT tagged. Next valid should be q4.
    const nextQSkip = computeNextQuestion(0, { q1: "other" }, questions);
    expect(nextQSkip?.id).toBe("q4");
  });
});
