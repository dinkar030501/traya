import { QuestionNode } from "@/schema/engine";
import { motion } from "framer-motion";
import { UploadCloud, CheckCircle } from "lucide-react";
import { useRef, useState } from "react";

interface Props {
  question: QuestionNode;
  value: any; // Typically a File object or URL
  onChange: (value: any) => void;
}

export default function ImageUpload({ question, value, onChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(
    value ? "uploaded" : null,
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create local preview immediately
      const url = URL.createObjectURL(file);
      setPreview(url);

      // We pass a simple marker to the store so we don't store large blobs in localStorage if we don't want to
      onChange({ name: file.name, loadedAt: Date.now() });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-6 flex flex-col items-center justify-center w-full"
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <button
        onClick={() => fileInputRef.current?.click()}
        className={`w-full aspect-video border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 transition-colors ${
          preview
            ? "border-emerald-500 bg-emerald-50"
            : "border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-emerald-300"
        }`}
      >
        {preview ? (
          <>
            <CheckCircle className="w-12 h-12 text-emerald-500 mb-4" />
            <p className="text-emerald-800 font-medium text-lg">
              Photo Uploaded Successfully
            </p>
            <p className="text-emerald-600/80 text-sm mt-1">Tap to change</p>
          </>
        ) : (
          <>
            <UploadCloud className="w-12 h-12 text-slate-400 mb-4" />
            <p className="text-slate-600 font-medium text-lg">
              Tap to upload scalp photo
            </p>
            <p className="text-slate-400 text-sm mt-2 max-w-[200px] text-center">
              Take a clear picture under bright lighting.
            </p>
          </>
        )}
      </button>
    </motion.div>
  );
}
