"use client";

import { motion } from "framer-motion";
import {
  GoogleSearchAdOutput,
  GoogleDisplayAdOutput,
  MetaAdOutput,
} from "@/types";
import { Globe, MoreVertical, MessageCircle, Share2, Heart } from "lucide-react";

interface GoogleSearchPreviewProps {
  adCopy: GoogleSearchAdOutput;
  url?: string;
}

export function GoogleSearchPreview({ adCopy, url }: GoogleSearchPreviewProps) {
  const displayUrl = url || "www.example.com";
  const paths = adCopy.displayPaths.filter((p) => p).join("/");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
    >
      <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">
        Google Search Preview
      </p>
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
            <Globe className="w-3 h-3 text-gray-500" />
          </div>
          <div>
            <p className="text-sm text-gray-800">{displayUrl}</p>
            <p className="text-xs text-gray-500">
              {displayUrl}/{paths && paths}
            </p>
          </div>
        </div>
        <div className="pt-1">
          <a href="#" className="text-xl text-blue-800 hover:underline font-medium leading-tight">
            {adCopy.headlines[0]} | {adCopy.headlines[1]}
          </a>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">
            {adCopy.descriptions[0]}
          </p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100">
        <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-medium">
          Sponsored
        </span>
      </div>
    </motion.div>
  );
}

interface GoogleDisplayPreviewProps {
  adCopy: GoogleDisplayAdOutput;
}

export function GoogleDisplayPreview({ adCopy }: GoogleDisplayPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
    >
      <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">
        Google Display Preview (300x250)
      </p>
      <div className="w-[300px] h-[250px] bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg overflow-hidden border border-gray-200 mx-auto">
        <div className="h-full flex flex-col p-4">
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-xs text-gray-500 mb-2">Ad</p>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              {adCopy.shortHeadline}
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              {adCopy.description}
            </p>
          </div>
          <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary-600 transition-colors">
            {adCopy.ctaSuggestions[0] || "Learn More"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface MetaAdPreviewProps {
  adCopy: MetaAdOutput;
  adType: "feed" | "stories" | "reels";
}

export function MetaAdPreview({ adCopy, adType }: MetaAdPreviewProps) {
  if (adType === "stories" || adType === "reels") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
      >
        <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">
          {adType === "stories" ? "Stories" : "Reels"} Preview (9:16)
        </p>
        <div className="w-[200px] h-[355px] bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl overflow-hidden mx-auto relative">
          <div className="absolute inset-0 flex flex-col">
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/30 rounded-full" />
                <span className="text-white text-sm font-semibold">Brand</span>
                <span className="text-white/70 text-xs">Sponsored</span>
              </div>
              <MoreVertical className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1" />
            <div className="p-4 bg-gradient-to-t from-black/50 to-transparent">
              <p className="text-white text-sm mb-2 line-clamp-2">
                {adCopy.primaryTexts[0]}
              </p>
              <button className="w-full bg-white text-gray-900 py-2 px-4 rounded-full font-semibold text-sm">
                {adCopy.ctaButton}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
    >
      <p className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">
        Feed Preview
      </p>
      <div className="max-w-[340px] bg-white border border-gray-200 rounded-lg overflow-hidden mx-auto">
        <div className="p-3 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" />
            <div>
              <p className="font-semibold text-sm">Brand Name</p>
              <p className="text-xs text-gray-500">Sponsored</p>
            </div>
          </div>
          <MoreVertical className="w-5 h-5 text-gray-400" />
        </div>
        <div className="p-3">
          <p className="text-sm text-gray-800 leading-relaxed">
            {adCopy.primaryTexts[0]}
          </p>
        </div>
        <div className="h-[200px] bg-gradient-to-br from-secondary-100 to-secondary-200 flex items-center justify-center">
          <span className="text-secondary-600 font-semibold">Ad Image</span>
        </div>
        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="font-semibold text-sm text-gray-900">
                {adCopy.headlines[0]}
              </p>
              <p className="text-xs text-gray-500">{adCopy.descriptions[0]}</p>
            </div>
            <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold">
              {adCopy.ctaButton}
            </button>
          </div>
        </div>
        <div className="px-3 pb-3 flex items-center justify-between text-gray-500">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-red-500">
              <Heart className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-1">
              <MessageCircle className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-1">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
