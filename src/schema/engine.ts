export type QuestionType = "single-choice" | "multi-select" | "image-upload";

export interface Option {
  id: string;
  label: string;
  value: string;
  tags?: string[];
}

export interface LogicCondition {
  requiresAllTags?: string[];
  requiresAnyTag?: string[];
  excludesTags?: string[];
}

export interface QuestionNode {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  illustration?: string;
  options?: Option[];
  conditions?: LogicCondition;
}

export interface DiagnosticSchema {
  questions: QuestionNode[];
}
