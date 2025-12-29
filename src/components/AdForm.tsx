"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Platform,
  GoogleAdType,
  MetaAdType,
  Tone,
  FormData,
} from "@/types";
import {
  Search,
  Monitor,
  Youtube,
  Instagram,
  Film,
  LayoutGrid,
  Plus,
  X,
  Sparkles,
  Mail,
  Link,
  Target,
  Tag,
  FileText,
  Users,
  Megaphone,
} from "lucide-react";

interface AdFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

const googleAdTypes: { value: GoogleAdType; label: string; icon: React.ReactNode }[] = [
  { value: "search", label: "Search Ads", icon: <Search className="w-4 h-4" /> },
  { value: "display", label: "Display Ads", icon: <Monitor className="w-4 h-4" /> },
  { value: "youtube", label: "YouTube Ads", icon: <Youtube className="w-4 h-4" /> },
];

const metaAdTypes: { value: MetaAdType; label: string; icon: React.ReactNode }[] = [
  { value: "feed", label: "Feed", icon: <LayoutGrid className="w-4 h-4" /> },
  { value: "stories", label: "Stories", icon: <Instagram className="w-4 h-4" /> },
  { value: "reels", label: "Reels", icon: <Film className="w-4 h-4" /> },
];

const tones: { value: Tone; label: string; emoji: string }[] = [
  { value: "professional", label: "Professional", emoji: "💼" },
  { value: "urgent", label: "Urgent", emoji: "⚡" },
  { value: "friendly", label: "Friendly", emoji: "😊" },
  { value: "exclusive", label: "Exclusive", emoji: "✨" },
];

export default function AdForm({ onSubmit, isLoading }: AdFormProps) {
  const [platform, setPlatform] = useState<Platform>("google");
  const [adType, setAdType] = useState<GoogleAdType | MetaAdType>("search");
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [uniqueSellingPoints, setUniqueSellingPoints] = useState<string[]>(["", ""]);
  const [offer, setOffer] = useState("");
  const [landingPageUrl, setLandingPageUrl] = useState("");
  const [tone, setTone] = useState<Tone>("professional");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePlatformChange = (newPlatform: Platform) => {
    setPlatform(newPlatform);
    setAdType(newPlatform === "google" ? "search" : "feed");
  };

  const handleAddUSP = () => {
    if (uniqueSellingPoints.length < 5) {
      setUniqueSellingPoints([...uniqueSellingPoints, ""]);
    }
  };

  const handleRemoveUSP = (index: number) => {
    if (uniqueSellingPoints.length > 2) {
      setUniqueSellingPoints(uniqueSellingPoints.filter((_, i) => i !== index));
    }
  };

  const handleUSPChange = (index: number, value: string) => {
    const newUSPs = [...uniqueSellingPoints];
    newUSPs[index] = value;
    setUniqueSellingPoints(newUSPs);
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!productName.trim()) {
      newErrors.productName = "Product name is required";
    }

    if (!productDescription.trim()) {
      newErrors.productDescription = "Product description is required";
    }

    if (!targetAudience.trim()) {
      newErrors.targetAudience = "Target audience is required";
    }

    const filledUSPs = uniqueSellingPoints.filter((usp) => usp.trim());
    if (filledUSPs.length < 2) {
      newErrors.uniqueSellingPoints = "At least 2 unique selling points are required";
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (landingPageUrl && !/^https?:\/\/.+/.test(landingPageUrl)) {
      newErrors.landingPageUrl = "Please enter a valid URL starting with http:// or https://";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const formData: FormData = {
      platform,
      adType,
      productName: productName.trim(),
      productDescription: productDescription.trim(),
      targetAudience: targetAudience.trim(),
      uniqueSellingPoints: uniqueSellingPoints.filter((usp) => usp.trim()),
      offer: offer.trim(),
      landingPageUrl: landingPageUrl.trim(),
      tone,
      email: email.trim(),
    };

    onSubmit(formData);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      onSubmit={handleSubmit}
      className="card space-y-6"
    >
      {/* Platform Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          <Megaphone className="w-4 h-4 inline mr-2" />
          Select Platform
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handlePlatformChange("google")}
            className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
              platform === "google"
                ? "border-primary bg-primary-50 text-primary-700"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="font-semibold">Google Ads</span>
          </button>
          <button
            type="button"
            onClick={() => handlePlatformChange("meta")}
            className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
              platform === "meta"
                ? "border-secondary bg-secondary-50 text-secondary-700"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="font-semibold">Meta Ads</span>
          </button>
        </div>
      </div>

      {/* Ad Type Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          <LayoutGrid className="w-4 h-4 inline mr-2" />
          Ad Type
        </label>
        <div className="flex flex-wrap gap-2">
          <AnimatePresence mode="wait">
            {platform === "google" ? (
              <motion.div
                key="google-types"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap gap-2"
              >
                {googleAdTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setAdType(type.value)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 flex items-center gap-2 text-sm font-medium ${
                      adType === type.value
                        ? "border-primary bg-primary-50 text-primary-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    }`}
                  >
                    {type.icon}
                    {type.label}
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="meta-types"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap gap-2"
              >
                {metaAdTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setAdType(type.value)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 flex items-center gap-2 text-sm font-medium ${
                      adType === type.value
                        ? "border-secondary bg-secondary-50 text-secondary-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-600"
                    }`}
                  >
                    {type.icon}
                    {type.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Product/Service Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Tag className="w-4 h-4 inline mr-2" />
          Product/Service Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="e.g., Premium Coffee Subscription"
          className={`input-field ${errors.productName ? "border-red-300 focus:ring-red-500" : ""}`}
        />
        {errors.productName && (
          <p className="mt-1 text-sm text-red-500">{errors.productName}</p>
        )}
      </div>

      {/* Product Description */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <FileText className="w-4 h-4 inline mr-2" />
          Product Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={productDescription}
          onChange={(e) => setProductDescription(e.target.value)}
          placeholder="Describe your product or service in detail..."
          rows={3}
          className={`input-field resize-none ${
            errors.productDescription ? "border-red-300 focus:ring-red-500" : ""
          }`}
        />
        {errors.productDescription && (
          <p className="mt-1 text-sm text-red-500">{errors.productDescription}</p>
        )}
      </div>

      {/* Target Audience */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Users className="w-4 h-4 inline mr-2" />
          Target Audience <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={targetAudience}
          onChange={(e) => setTargetAudience(e.target.value)}
          placeholder="e.g., Young professionals aged 25-35 interested in specialty coffee"
          className={`input-field ${errors.targetAudience ? "border-red-300 focus:ring-red-500" : ""}`}
        />
        {errors.targetAudience && (
          <p className="mt-1 text-sm text-red-500">{errors.targetAudience}</p>
        )}
      </div>

      {/* Unique Selling Points */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Target className="w-4 h-4 inline mr-2" />
          Unique Selling Points <span className="text-red-500">*</span>
          <span className="text-gray-400 font-normal ml-2">(min 2)</span>
        </label>
        <div className="space-y-2">
          {uniqueSellingPoints.map((usp, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={usp}
                onChange={(e) => handleUSPChange(index, e.target.value)}
                placeholder={`USP ${index + 1}`}
                className="input-field"
              />
              {uniqueSellingPoints.length > 2 && (
                <button
                  type="button"
                  onClick={() => handleRemoveUSP(index)}
                  className="p-3 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}
        </div>
        {uniqueSellingPoints.length < 5 && (
          <button
            type="button"
            onClick={handleAddUSP}
            className="mt-2 flex items-center gap-1 text-sm text-primary hover:text-primary-600 font-medium"
          >
            <Plus className="w-4 h-4" />
            Add another USP
          </button>
        )}
        {errors.uniqueSellingPoints && (
          <p className="mt-1 text-sm text-red-500">{errors.uniqueSellingPoints}</p>
        )}
      </div>

      {/* Offer/Promo (Optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Tag className="w-4 h-4 inline mr-2" />
          Offer/Promo <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={offer}
          onChange={(e) => setOffer(e.target.value)}
          placeholder="e.g., 20% off first order, Free shipping"
          className="input-field"
        />
      </div>

      {/* Landing Page URL (Optional) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Link className="w-4 h-4 inline mr-2" />
          Landing Page URL <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="url"
          value={landingPageUrl}
          onChange={(e) => setLandingPageUrl(e.target.value)}
          placeholder="https://example.com/landing-page"
          className={`input-field ${errors.landingPageUrl ? "border-red-300 focus:ring-red-500" : ""}`}
        />
        {errors.landingPageUrl && (
          <p className="mt-1 text-sm text-red-500">{errors.landingPageUrl}</p>
        )}
      </div>

      {/* Tone Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Tone of Voice
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {tones.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTone(t.value)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-1 ${
                tone === t.value
                  ? "border-primary bg-primary-50 text-primary-700"
                  : "border-gray-200 hover:border-gray-300 text-gray-600"
              }`}
            >
              <span className="text-xl">{t.emoji}</span>
              <span className="text-sm font-medium">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Email (Lead Capture) */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          <Mail className="w-4 h-4 inline mr-2" />
          Email <span className="text-gray-400 font-normal">(for updates & tips)</span>
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className={`input-field ${errors.email ? "border-red-300 focus:ring-red-500" : ""}`}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: isLoading ? 1 : 1.02 }}
        whileTap={{ scale: isLoading ? 1 : 0.98 }}
        className={`w-full btn-primary flex items-center justify-center gap-2 ${
          isLoading ? "opacity-70 cursor-not-allowed" : ""
        }`}
      >
        <Sparkles className="w-5 h-5" />
        {isLoading ? "Generating..." : "Generate Ad Copy"}
      </motion.button>
    </motion.form>
  );
}
