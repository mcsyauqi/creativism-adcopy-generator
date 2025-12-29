"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import CharacterCount from "./CharacterCount";

interface CopyItemProps {
  label: string;
  text: string;
  maxLength?: number;
  index?: number;
}

export default function CopyItem({
  label,
  text,
  maxLength,
  index,
}: CopyItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isOverLimit = maxLength ? text.length > maxLength : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index ? index * 0.05 : 0 }}
      className={`p-4 rounded-lg border ${
        isOverLimit ? "border-red-200 bg-red-50" : "border-gray-200 bg-gray-50"
      } hover:border-gray-300 transition-colors group`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </span>
        <div className="flex items-center gap-2">
          {maxLength && (
            <CharacterCount current={text.length} max={maxLength} />
          )}
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`p-1.5 rounded-md transition-colors ${
              copied
                ? "bg-green-100 text-green-600"
                : "bg-white text-gray-400 hover:text-primary opacity-0 group-hover:opacity-100"
            }`}
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className="w-4 h-4" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </motion.button>
        </div>
      </div>
      <p className={`text-gray-800 ${isOverLimit ? "text-red-700" : ""}`}>
        {text}
      </p>
    </motion.div>
  );
}
