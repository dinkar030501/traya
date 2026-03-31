"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuizStore } from "@/store/useQuizStore";
import { diagnosticSchema } from "@/lib/quizLogic";
import SingleChoice from "./inputs/SingleChoice";
import MultiSelect from "./inputs/MultiSelect";
import ImageUpload from "./inputs/ImageUpload";
import LazyIllustration from "../ui/LazyIllustration";
import { ChevronLeft } from "lucide-react";
import { z } from "zod";

export default function EngineLayout() {
  const {
    currentQuestionId,
    answers,
    setAnswer,
    goNext,
    goBack,
    isComplete,
    history,
    reset,
  } = useQuizStore();
  const [error, setError] = useState<string | null>(null);

  // Mounted check to prevent hydration mismatch for Zustand persist
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Engine...
      </div>
    );

  if (isComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full p-8 bg-white rounded-2xl shadow-xl text-center"
        >
          <h1 className="text-3xl font-bold mb-4 text-emerald-600">
            Diagnosis Complete
          </h1>
          <p className="text-slate-600 mb-8">
            Your specialized 3-Science plan is ready.
          </p>
          <button
            onClick={reset}
            className="w-full py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
          >
            Retake Assessment
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = diagnosticSchema.questions.find(
    (q) => q.id === currentQuestionId,
  );
  const currentAnswer = answers[currentQuestionId as string];

  const handleNext = () => {
    // Validation Logic with Zod
    if (!currentQuestion) return;

    let schema;
    if (currentQuestion.type === "single-choice") {
      schema = z.string().min(1, "Please select an option");
    } else if (currentQuestion.type === "multi-select") {
      schema = z.array(z.string()).min(1, "Select at least one option");
    } else if (currentQuestion.type === "image-upload") {
      schema = z
        .any()
        .refine(
          (val) => val !== undefined && val !== null,
          "Please upload a photo",
        );
    }

    try {
      if (schema) schema.parse(currentAnswer);
      setError(null);
      goNext();
    } catch (e) {
      if (e instanceof z.ZodError) {
        setError(e.errors[0].message);
      }
    }
  };

  if (!currentQuestion) return <div>Question not found</div>;

  // Calculate Progress
  const progressPercent = Math.min(
    (history.length / diagnosticSchema.questions.length) * 100,
    100,
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header & Progress */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-slate-50/80 backdrop-blur z-10 w-full max-w-2xl mx-auto">
        <button
          onClick={goBack}
          disabled={history.length === 0}
          className="p-2 -ml-2 text-slate-400 hover:text-slate-800 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 mx-8 h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col w-full max-w-2xl mx-auto px-6 py-8 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            <h2 className="text-3xl font-bold text-slate-800 mb-2 leading-tight">
              {currentQuestion.title}
            </h2>
            {currentQuestion.description && (
              <p className="text-slate-500 mb-8">
                {currentQuestion.description}
              </p>
            )}

            {currentQuestion.illustration && (
              <LazyIllustration
                src={currentQuestion.illustration}
                alt={`${currentQuestion.title} illustration`}
                className="w-full aspect-video mb-8"
              />
            )}

            <div className="flex-1">
              {currentQuestion.type === "single-choice" && (
                <SingleChoice
                  question={currentQuestion}
                  value={currentAnswer}
                  onChange={(val) => {
                    setAnswer(currentQuestion.id, val);
                    setError(null);
                  }}
                />
              )}
              {currentQuestion.type === "multi-select" && (
                <MultiSelect
                  question={currentQuestion}
                  value={currentAnswer || []}
                  onChange={(val) => {
                    setAnswer(currentQuestion.id, val);
                    setError(null);
                  }}
                />
              )}
              {currentQuestion.type === "image-upload" && (
                <ImageUpload
                  question={currentQuestion}
                  value={currentAnswer}
                  onChange={(val) => {
                    setAnswer(currentQuestion.id, val);
                    setError(null);
                  }}
                />
              )}
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 font-medium mb-4"
              >
                {error}
              </motion.p>
            )}

            <button
              onClick={handleNext}
              className="mt-8 w-full py-4 rounded-2xl bg-slate-900 text-white font-medium text-lg hover:bg-slate-800 hover:shadow-lg transition-all active:scale-[0.98]"
            >
              Continue
            </button>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
