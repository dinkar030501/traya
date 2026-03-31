import { QuestionNode } from "@/schema/engine";
import { motion } from "framer-motion";

interface Props {
  question: QuestionNode;
  value: string[];
  onChange: (value: string[]) => void;
}

export default function MultiSelect({ question, value, onChange }: Props) {
  const toggleOption = (optValue: string) => {
    if (value.includes(optValue)) {
      onChange(value.filter((v) => v !== optValue));
    } else {
      onChange([...value, optValue]);
    }
  };

  return (
    <div className="flex flex-col gap-3 mt-4">
      {question.options?.map((opt, i) => {
        const isSelected = value.includes(opt.value);
        return (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => toggleOption(opt.value)}
            className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
              isSelected
                ? "border-emerald-500 bg-emerald-50/50 text-emerald-900 shadow-sm"
                : "border-slate-200 hover:border-emerald-200 hover:bg-slate-50 text-slate-700"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-md border-2 mr-3 flex items-center justify-center ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-500"
                    : "border-slate-300"
                }`}
              >
                {isSelected && (
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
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
