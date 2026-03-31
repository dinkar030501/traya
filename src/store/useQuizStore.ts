import { create } from "zustand";
import { persist } from "zustand/middleware";
import { diagnosticSchema, computeNextQuestion } from "@/lib/quizLogic";

interface QuizState {
  answers: Record<string, any>;
  history: string[]; // stack of question IDs previous visited
  currentQuestionId: string | null;
  isComplete: boolean;

  setAnswer: (questionId: string, value: any) => void;
  goNext: () => void;
  goBack: () => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      answers: {},
      history: [],
      currentQuestionId: diagnosticSchema.questions[0]?.id || null,
      isComplete: false,

      setAnswer: (questionId, value) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: value },
        })),

      goNext: () => {
        const state = get();
        if (!state.currentQuestionId) return;

        const currentIndex = diagnosticSchema.questions.findIndex(
          (q) => q.id === state.currentQuestionId,
        );
        if (currentIndex === -1) return;

        const nextQuestion = computeNextQuestion(currentIndex, state.answers);

        if (nextQuestion) {
          set((s) => ({
            history: [...s.history, s.currentQuestionId as string],
            currentQuestionId: nextQuestion.id,
          }));
        } else {
          set({ isComplete: true });
        }
      },

      goBack: () => {
        set((state) => {
          if (state.history.length === 0) return state;
          const newHistory = [...state.history];
          const previousQuestionId = newHistory.pop();
          return {
            history: newHistory,
            currentQuestionId: previousQuestionId || null,
            isComplete: false,
          };
        });
      },

      reset: () =>
        set({
          answers: {},
          history: [],
          currentQuestionId: diagnosticSchema.questions[0]?.id || null,
          isComplete: false,
        }),
    }),
    {
      name: "traya-quiz-storage",
    },
  ),
);
