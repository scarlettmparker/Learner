import { describe, expect, it } from "vitest";
import { QuestionType, type Question } from "../src/generated/graphql.js";
import type { QuizQuestion } from "../src/quiz/generate.js";
import { planQuestions } from "../src/quiz/reuse.js";

/**
 * Builds a stored question for the planner.
 *
 * @param id - question id
 * @param stem - question stem
 * @returns stored question
 */
function existing(id: string, stem: string): Question {
  return {
    id,
    type: QuestionType.Fill,
    stem,
    answer: "answer",
    explanation: "explanation",
    options: null,
    remoteObject: [],
    createdAt: "2026-01-01T00:00:00Z",
  };
}

/**
 * Builds a generated question for the planner.
 *
 * @param stem - question stem
 * @returns generated question
 */
function generated(stem: string): QuizQuestion {
  return {
    type: "fill",
    stem,
    answer: "answer",
    explanation: "explanation",
  };
}

describe("planQuestions", () => {
  it("reuses a question when the normalized stem matches", () => {
    const plan = planQuestions(
      [generated("WHAT IS ____ [concept]?")],
      [existing("q1", "what is ____ [concept]")],
    );

    expect(plan.reuse).toHaveLength(1);
    expect(plan.reuse[0].questionId).toBe("q1");
    expect(plan.create).toHaveLength(0);
  });

  it("creates a question when nothing matches", () => {
    const plan = planQuestions(
      [generated("A new question?")],
      [existing("q1", "A different question?")],
    );

    expect(plan.create).toHaveLength(1);
    expect(plan.reuse).toHaveLength(0);
  });
});
