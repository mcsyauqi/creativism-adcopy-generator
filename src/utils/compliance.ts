import { ComplianceResult, ComplianceIssue, PROHIBITED_WORDS } from "@/types";

export function checkCompliance(texts: string[]): ComplianceResult {
  const issues: ComplianceIssue[] = [];

  for (const text of texts) {
    const lowerText = text.toLowerCase();

    for (const word of PROHIBITED_WORDS) {
      if (lowerText.includes(word.toLowerCase())) {
        issues.push({
          text: text,
          issue: `Contains prohibited word/phrase: "${word}"`,
          suggestion: getSuggestion(word),
        });
      }
    }

    // Check for excessive punctuation
    const exclamationCount = (text.match(/!/g) || []).length;
    if (exclamationCount > 1) {
      issues.push({
        text: text,
        issue: "Contains multiple exclamation marks",
        suggestion: "Use only one exclamation mark for emphasis",
      });
    }

    // Check for all caps words (more than 2 consecutive caps words)
    const capsWordsMatch = text.match(/\b[A-Z]{2,}\b/g);
    if (capsWordsMatch && capsWordsMatch.length > 2) {
      issues.push({
        text: text,
        issue: "Contains excessive capitalization",
        suggestion: "Use normal sentence case for better readability and compliance",
      });
    }

    // Check for excessive special characters
    const specialChars = (text.match(/[!@#$%^&*()_+=\[\]{}|\\:";'<>?,./]/g) || []).length;
    if (specialChars > text.length * 0.15) {
      issues.push({
        text: text,
        issue: "Contains excessive special characters",
        suggestion: "Reduce the use of special characters",
      });
    }
  }

  return {
    isCompliant: issues.length === 0,
    issues: issues,
  };
}

function getSuggestion(prohibitedWord: string): string {
  const suggestions: Record<string, string> = {
    "guarantee": "Use 'We aim to provide' or 'We strive for'",
    "guaranteed": "Use 'Backed by our commitment' or 'Quality assured'",
    "free money": "Focus on the value proposition instead",
    "100% free": "Use 'No cost' or 'Complimentary'",
    "no risk": "Use 'Low risk' or 'Try with confidence'",
    "act now": "Use 'Discover today' or 'Learn more'",
    "limited time only": "Use 'Special offer' or 'Available now'",
    "miracle": "Use 'Effective' or 'Powerful'",
    "secret": "Use 'Exclusive insights' or 'Expert tips'",
    "revolutionary": "Use 'Innovative' or 'Advanced'",
    "breakthrough": "Use 'Cutting-edge' or 'Modern approach'",
    "instant results": "Use 'Quick results' or 'See results soon'",
    "click here": "Use descriptive CTA like 'Shop now' or 'Learn more'",
    "buy now": "Use 'Get started' or 'Order today'",
    "#1": "Use 'Top-rated' or 'Highly rated'",
    "best in class": "Use 'Industry-leading' or 'Premium quality'",
    "lowest price": "Use 'Competitive pricing' or 'Great value'",
    "highest quality": "Use 'Premium quality' or 'High-grade'",
  };

  return suggestions[prohibitedWord.toLowerCase()] || "Consider using alternative phrasing";
}

export function getCharacterCountStatus(
  current: number,
  max: number
): "ok" | "warning" | "error" {
  const percentage = (current / max) * 100;

  if (current > max) return "error";
  if (percentage >= 90) return "warning";
  return "ok";
}

export function formatCharCount(current: number, max: number): string {
  return `${current}/${max}`;
}
