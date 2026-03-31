import { QuestionNode } from "@/schema/engine";
import { motion } from "framer-motion";

interface Props {
  question: QuestionNode;
  value: string | undefined;
  onChange: (value: string) => void;
}

export default function SingleChoice({ question, value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-3 mt-4">
      {question.options?.map((opt, i) => {
        const isSelected = value === opt.value;
        return (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onChange(opt.value)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
              isSelected
                ? "border-emerald-500 bg-emerald-50/50 text-emerald-900 shadow-sm"
                : "border-slate-200 hover:border-emerald-200 hover:bg-slate-50 text-slate-700"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  isSelected ? "border-emerald-500" : "border-slate-300"
                }`}
              >
                {isSelected && (
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                )}
              </div>
              <span className="text-lg font-medium">{opt.label}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
