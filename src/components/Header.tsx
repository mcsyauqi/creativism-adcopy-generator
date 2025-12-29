"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-sm border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Ad Copy Generator
              </h1>
              <p className="text-sm text-gray-500">by Creativism</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full font-medium">
              Google Ads
            </span>
            <span className="px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full font-medium">
              Meta Ads
            </span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
