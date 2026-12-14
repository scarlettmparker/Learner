import type { Question } from "../generated/graphql.js";
import type { QuizQuestion } from "./generate.js";
import { normalizeStem } from "./normalize.js";

export type QuestionPlan = {
  /**
   * Existing questions to link to the attempt.
   */
  reuse: Array<{ questionId: string; generated: QuizQuestion }>;
  /**
   * New questions to create.
   */
  create: QuizQuestion[];
};

/**
 * Splits generated questions into existing and new.
 *
 * @param generated - generated questions
 * @param existing - existing questions for the parent
 * @returns reused and new questions
 */
export function planQuestions(
  generated: QuizQuestion[],
  existing: Question[],
): QuestionPlan {
  const byStem = new Map(existing.map((q) => [normalizeStem(q.stem), q.id]));
  const reuse: QuestionPlan["reuse"] = [];
  const create: QuizQuestion[] = [];
  for (const question of generated) {
    const questionId = byStem.get(normalizeStem(question.stem));
    if (questionId) {
      reuse.push({ questionId, generated: question });
    } else {
      create.push(question);
    }
  }
  return { reuse, create };
}
