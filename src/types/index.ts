export type Platform = "google" | "meta";

export type GoogleAdType = "search" | "display" | "youtube";
export type MetaAdType = "feed" | "stories" | "reels";
export type AdType = GoogleAdType | MetaAdType;

export type Tone = "professional" | "urgent" | "friendly" | "exclusive";

export interface FormData {
  platform: Platform;
  adType: AdType;
  productName: string;
  productDescription: string;
  targetAudience: string;
  uniqueSellingPoints: string[];
  offer: string;
  landingPageUrl: string;
  tone: Tone;
  email: string;
}

// Google Search Ads output
export interface GoogleSearchAdOutput {
  headlines: string[]; // 5 headlines, max 30 chars each
  descriptions: string[]; // 3 descriptions, max 90 chars each
  displayPaths: string[]; // 2 display URL paths
}

// Google Display Ads output
export interface GoogleDisplayAdOutput {
  shortHeadline: string; // max 25 chars
  longHeadline: string; // max 90 chars
  description: string; // max 90 chars
  ctaSuggestions: string[];
}

// Meta Ads output
export interface MetaAdOutput {
  primaryTexts: string[]; // 3 variations
  headlines: string[]; // 3 variations
  descriptions: string[]; // 3 variations
  ctaButton: string;
}

// A/B Test variations
export interface ABTestVariation {
  name: string;
  variant: string;
  originalText: string;
  variationText: string;
  testHypothesis: string;
}

// Compliance check result
export interface ComplianceResult {
  isCompliant: boolean;
  issues: ComplianceIssue[];
}

export interface ComplianceIssue {
  text: string;
  issue: string;
  suggestion: string;
}

// Full generated output
export interface GeneratedAdCopy {
  googleSearchAd?: GoogleSearchAdOutput;
  googleDisplayAd?: GoogleDisplayAdOutput;
  metaAd?: MetaAdOutput;
  abTestSuggestions: ABTestVariation[];
  complianceResult: ComplianceResult;
}

// Character limits
export const CHARACTER_LIMITS = {
  googleSearch: {
    headline: 30,
    description: 90,
    displayPath: 15,
  },
  googleDisplay: {
    shortHeadline: 25,
    longHeadline: 90,
    description: 90,
  },
  meta: {
    primaryText: 125,
    headline: 40,
    description: 125,
  },
};

// Prohibited words list
export const PROHIBITED_WORDS = [
  "guarantee",
  "guaranteed",
  "free money",
  "get rich quick",
  "100% free",
  "no risk",
  "act now",
  "limited time only",
  "once in a lifetime",
  "miracle",
  "secret",
  "revolutionary",
  "breakthrough",
  "instant results",
  "lose weight fast",
  "click here",
  "buy now",
  "order now",
  "call now",
  "don't delete",
  "urgent",
  "prize",
  "winner",
  "lottery",
  "casino",
  "crypto",
  "bitcoin",
  "make money online",
  "work from home",
  "be your own boss",
  "earn extra cash",
  "double your income",
  "#1",
  "best in class",
  "lowest price",
  "highest quality",
];
