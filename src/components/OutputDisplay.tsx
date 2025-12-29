"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GeneratedAdCopy,
  FormData,
  CHARACTER_LIMITS,
} from "@/types";
import CopyItem from "./CopyItem";
import {
  GoogleSearchPreview,
  GoogleDisplayPreview,
  MetaAdPreview,
} from "./AdPreview";
import {
  Copy,
  Check,
  AlertTriangle,
  CheckCircle,
  FlaskConical,
  Eye,
  List,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface OutputDisplayProps {
  result: GeneratedAdCopy;
  formData: FormData;
}

export default function OutputDisplay({ result, formData }: OutputDisplayProps) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [expandedABTest, setExpandedABTest] = useState<number | null>(null);

  const copyAllToClipboard = async () => {
    let allText = "";

    if (result.googleSearchAd) {
      allText += "=== Google Search Ads ===\n\n";
      allText += "Headlines:\n";
      result.googleSearchAd.headlines.forEach((h, i) => {
        allText += `${i + 1}. ${h}\n`;
      });
      allText += "\nDescriptions:\n";
      result.googleSearchAd.descriptions.forEach((d, i) => {
        allText += `${i + 1}. ${d}\n`;
      });
      allText += "\nDisplay Paths:\n";
      result.googleSearchAd.displayPaths.forEach((p, i) => {
        allText += `${i + 1}. ${p}\n`;
      });
    }

    if (result.googleDisplayAd) {
      allText += "=== Google Display Ads ===\n\n";
      allText += `Short Headline: ${result.googleDisplayAd.shortHeadline}\n`;
      allText += `Long Headline: ${result.googleDisplayAd.longHeadline}\n`;
      allText += `Description: ${result.googleDisplayAd.description}\n`;
      allText += "\nCTA Suggestions:\n";
      result.googleDisplayAd.ctaSuggestions.forEach((c, i) => {
        allText += `${i + 1}. ${c}\n`;
      });
    }

    if (result.metaAd) {
      allText += "=== Meta Ads ===\n\n";
      allText += "Primary Texts:\n";
      result.metaAd.primaryTexts.forEach((t, i) => {
        allText += `${i + 1}. ${t}\n`;
      });
      allText += "\nHeadlines:\n";
      result.metaAd.headlines.forEach((h, i) => {
        allText += `${i + 1}. ${h}\n`;
      });
      allText += "\nDescriptions:\n";
      result.metaAd.descriptions.forEach((d, i) => {
        allText += `${i + 1}. ${d}\n`;
      });
      allText += `\nCTA Button: ${result.metaAd.ctaButton}\n`;
    }

    await navigator.clipboard.writeText(allText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header with Copy All button */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Generated Ad Copy</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            {showPreview ? <List className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showPreview ? "Hide Preview" : "Show Preview"}
          </button>
          <motion.button
            onClick={copyAllToClipboard}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              copiedAll
                ? "bg-green-100 text-green-700"
                : "bg-primary text-white hover:bg-primary-600"
            }`}
          >
            {copiedAll ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy All
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Preview Section */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mb-6">
              {result.googleSearchAd && (
                <GoogleSearchPreview
                  adCopy={result.googleSearchAd}
                  url={formData.landingPageUrl}
                />
              )}
              {result.googleDisplayAd && (
                <GoogleDisplayPreview adCopy={result.googleDisplayAd} />
              )}
              {result.metaAd && (
                <MetaAdPreview
                  adCopy={result.metaAd}
                  adType={formData.adType as "feed" | "stories" | "reels"}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google Search Ads Output */}
      {result.googleSearchAd && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-600" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              </svg>
            </span>
            Google Search Ads
          </h3>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Headlines (max 30 characters)
              </p>
              <div className="space-y-2">
                {result.googleSearchAd.headlines.map((headline, index) => (
                  <CopyItem
                    key={index}
                    label={`Headline ${index + 1}`}
                    text={headline}
                    maxLength={CHARACTER_LIMITS.googleSearch.headline}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Descriptions (max 90 characters)
              </p>
              <div className="space-y-2">
                {result.googleSearchAd.descriptions.map((desc, index) => (
                  <CopyItem
                    key={index}
                    label={`Description ${index + 1}`}
                    text={desc}
                    maxLength={CHARACTER_LIMITS.googleSearch.description}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Display URL Paths (max 15 characters)
              </p>
              <div className="space-y-2">
                {result.googleSearchAd.displayPaths.map((path, index) => (
                  <CopyItem
                    key={index}
                    label={`Path ${index + 1}`}
                    text={path}
                    maxLength={CHARACTER_LIMITS.googleSearch.displayPath}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Google Display Ads Output */}
      {result.googleDisplayAd && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              </svg>
            </span>
            Google Display Ads
          </h3>

          <div className="space-y-3">
            <CopyItem
              label="Short Headline"
              text={result.googleDisplayAd.shortHeadline}
              maxLength={CHARACTER_LIMITS.googleDisplay.shortHeadline}
              index={0}
            />
            <CopyItem
              label="Long Headline"
              text={result.googleDisplayAd.longHeadline}
              maxLength={CHARACTER_LIMITS.googleDisplay.longHeadline}
              index={1}
            />
            <CopyItem
              label="Description"
              text={result.googleDisplayAd.description}
              maxLength={CHARACTER_LIMITS.googleDisplay.description}
              index={2}
            />
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                CTA Suggestions
              </p>
              <div className="flex flex-wrap gap-2">
                {result.googleDisplayAd.ctaSuggestions.map((cta, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                  >
                    {cta}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meta Ads Output */}
      {result.metaAd && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-600" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </span>
            Meta Ads (Facebook / Instagram)
          </h3>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Primary Text Variations
              </p>
              <div className="space-y-2">
                {result.metaAd.primaryTexts.map((text, index) => (
                  <CopyItem
                    key={index}
                    label={`Variation ${index + 1}`}
                    text={text}
                    maxLength={CHARACTER_LIMITS.meta.primaryText}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Headline Variations
              </p>
              <div className="space-y-2">
                {result.metaAd.headlines.map((headline, index) => (
                  <CopyItem
                    key={index}
                    label={`Headline ${index + 1}`}
                    text={headline}
                    maxLength={CHARACTER_LIMITS.meta.headline}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                Description Variations
              </p>
              <div className="space-y-2">
                {result.metaAd.descriptions.map((desc, index) => (
                  <CopyItem
                    key={index}
                    label={`Description ${index + 1}`}
                    text={desc}
                    maxLength={CHARACTER_LIMITS.meta.description}
                    index={index}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-600 mb-2">
                CTA Button
              </p>
              <span className="inline-flex px-4 py-2 bg-secondary text-white rounded-lg font-semibold">
                {result.metaAd.ctaButton}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* A/B Test Suggestions */}
      {result.abTestSuggestions.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-purple-600" />
            </span>
            A/B Test Suggestions
          </h3>

          <div className="space-y-3">
            {result.abTestSuggestions.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedABTest(expandedABTest === index ? null : index)
                  }
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{test.name}</p>
                    <p className="text-sm text-gray-500">
                      Testing: {test.variant}
                    </p>
                  </div>
                  {expandedABTest === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedABTest === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 space-y-3 border-t border-gray-100">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-xs font-semibold text-gray-500 mb-1">
                              Original (Control)
                            </p>
                            <p className="text-sm text-gray-800">
                              {test.originalText}
                            </p>
                          </div>
                          <div className="p-3 bg-purple-50 rounded-lg">
                            <p className="text-xs font-semibold text-purple-600 mb-1">
                              Variation
                            </p>
                            <p className="text-sm text-gray-800">
                              {test.variationText}
                            </p>
                          </div>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-xs font-semibold text-blue-600 mb-1">
                            Test Hypothesis
                          </p>
                          <p className="text-sm text-gray-700">
                            {test.testHypothesis}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Compliance Check */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              result.complianceResult.isCompliant
                ? "bg-green-100"
                : "bg-yellow-100"
            }`}
          >
            {result.complianceResult.isCompliant ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            )}
          </span>
          Compliance Check
        </h3>

        {result.complianceResult.isCompliant ? (
          <div className="p-4 bg-green-50 rounded-lg border border-green-100">
            <p className="text-green-700 font-medium flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              All ad copy passes compliance checks
            </p>
            <p className="text-green-600 text-sm mt-1">
              No prohibited words or phrases detected. Your ad copy follows best
              practices.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
              <p className="text-yellow-700 font-medium flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {result.complianceResult.issues.length} potential issue(s) found
              </p>
              <p className="text-yellow-600 text-sm mt-1">
                Review the issues below and consider making changes to improve
                ad approval chances.
              </p>
            </div>
            {result.complianceResult.issues.map((issue, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-white border border-yellow-200 rounded-lg"
              >
                <p className="text-sm text-gray-800 mb-2">
                  <span className="font-semibold">Text:</span> &quot;{issue.text.substring(0, 50)}...&quot;
                </p>
                <p className="text-sm text-yellow-700 mb-1">
                  <span className="font-semibold">Issue:</span> {issue.issue}
                </p>
                <p className="text-sm text-green-600">
                  <span className="font-semibold">Suggestion:</span>{" "}
                  {issue.suggestion}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
