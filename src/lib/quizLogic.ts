import { QuestionNode, DiagnosticSchema } from "@/schema/engine";
import diagnosticDataRaw from "@/schema/diagnostic-data.json";

export const diagnosticSchema = diagnosticDataRaw as DiagnosticSchema;

export function evaluateConditions(
  conditions: QuestionNode["conditions"],
  tags: Set<string>,
): boolean {
  if (!conditions) return true;

  if (conditions.requiresAllTags && conditions.requiresAllTags.length > 0) {
    const hasAll = conditions.requiresAllTags.every((t) => tags.has(t));
    if (!hasAll) return false;
  }

  if (conditions.requiresAnyTag && conditions.requiresAnyTag.length > 0) {
    const hasAny = conditions.requiresAnyTag.some((t) => tags.has(t));
    if (!hasAny) return false;
  }

  if (conditions.excludesTags && conditions.excludesTags.length > 0) {
    const hasExcluded = conditions.excludesTags.some((t) => tags.has(t));
    if (hasExcluded) return false;
  }

  return true;
}

export function computeNextQuestion(
  currentIndex: number,
  answers: Record<string, any>,
  questions: QuestionNode[] = diagnosticSchema.questions,
): QuestionNode | null {
  const tags = new Set<string>();

  // Extract tags from answered questions up to the current index
  for (let i = 0; i <= currentIndex; i++) {
    const q = questions[i];
    const answer = answers[q.id];
    if (answer !== undefined && q.options) {
      if (Array.isArray(answer)) {
        // Multi-select
        q.options.forEach((opt) => {
          if (answer.includes(opt.value) && opt.tags) {
            opt.tags.forEach((t) => tags.add(t));
          }
        });
      } else {
        // Single choice
        const selectedOpt = q.options.find((o) => o.value === answer);
        if (selectedOpt?.tags) {
          selectedOpt.tags.forEach((t) => tags.add(t));
        }
      }
    }
  }

  // Find the next question whose conditions are satisfied
  for (let i = currentIndex + 1; i < questions.length; i++) {
    const nextQ = questions[i];
    if (evaluateConditions(nextQ.conditions, tags)) {
      return nextQ;
    }
  }

  return null; // End of quiz
}
