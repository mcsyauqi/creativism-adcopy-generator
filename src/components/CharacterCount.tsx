"use client";

import { getCharacterCountStatus, formatCharCount } from "@/utils/compliance";

interface CharacterCountProps {
  current: number;
  max: number;
  className?: string;
}

export default function CharacterCount({
  current,
  max,
  className = "",
}: CharacterCountProps) {
  const status = getCharacterCountStatus(current, max);

  const statusClasses = {
    ok: "text-green-600 bg-green-50",
    warning: "text-yellow-600 bg-yellow-50",
    error: "text-red-600 bg-red-50",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusClasses[status]} ${className}`}
    >
      {formatCharCount(current, max)}
      {status === "error" && (
        <span className="ml-1 text-red-500">!</span>
      )}
    </span>
  );
}
