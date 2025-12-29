import { NextRequest, NextResponse } from "next/server";
import {
  FormData,
  GeneratedAdCopy,
  GoogleSearchAdOutput,
  GoogleDisplayAdOutput,
  MetaAdOutput,
  ABTestVariation,
} from "@/types";
import { checkCompliance } from "@/utils/compliance";

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const ZAPIER_WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL;

async function callOpenRouter(prompt: string): Promise<string> {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://creativism-adcopy.vercel.app",
      "X-Title": "Creativism Ad Copy Generator",
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an expert digital marketing copywriter specializing in Google Ads and Meta Ads.
You create compelling, conversion-focused ad copy that adheres to platform guidelines and character limits.
Always respond in valid JSON format only, without any markdown formatting or code blocks.`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const errorData = await response.text();
    console.error("OpenRouter API error:", errorData);
    throw new Error(`OpenRouter API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

async function sendToZapier(formData: FormData): Promise<void> {
  if (!ZAPIER_WEBHOOK_URL) return;

  try {
    await fetch(ZAPIER_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        platform: formData.platform,
        adType: formData.adType,
        productName: formData.productName,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (error) {
    console.error("Zapier webhook error:", error);
  }
}

function buildPrompt(formData: FormData): string {
  const baseInfo = `
Product/Service: ${formData.productName}
Description: ${formData.productDescription}
Target Audience: ${formData.targetAudience}
Unique Selling Points: ${formData.uniqueSellingPoints.join(", ")}
${formData.offer ? `Offer/Promo: ${formData.offer}` : ""}
${formData.landingPageUrl ? `Landing Page: ${formData.landingPageUrl}` : ""}
Tone: ${formData.tone}
`;

  if (formData.platform === "google") {
    if (formData.adType === "search") {
      return `${baseInfo}

Generate Google Search Ads copy with the following specifications:

1. Create exactly 5 headlines (MAXIMUM 30 characters each, including spaces)
2. Create exactly 3 descriptions (MAXIMUM 90 characters each, including spaces)
3. Create exactly 2 display URL paths (MAXIMUM 15 characters each, no slashes)

Important:
- Each headline and description must be unique and compelling
- Use power words and action verbs
- Include a call-to-action where appropriate
- Highlight the unique selling points
- Match the ${formData.tone} tone

Respond ONLY with this exact JSON structure (no markdown, no code blocks):
{
  "headlines": ["headline1", "headline2", "headline3", "headline4", "headline5"],
  "descriptions": ["description1", "description2", "description3"],
  "displayPaths": ["path1", "path2"]
}`;
    } else {
      return `${baseInfo}

Generate Google Display Ads copy with the following specifications:

1. Short headline (MAXIMUM 25 characters, including spaces)
2. Long headline (MAXIMUM 90 characters, including spaces)
3. Description (MAXIMUM 90 characters, including spaces)
4. 3 CTA button suggestions

Important:
- Create visually compelling headlines
- Description should be clear and action-oriented
- CTAs should be specific and action-oriented
- Match the ${formData.tone} tone

Respond ONLY with this exact JSON structure (no markdown, no code blocks):
{
  "shortHeadline": "short headline here",
  "longHeadline": "long headline here",
  "description": "description here",
  "ctaSuggestions": ["CTA1", "CTA2", "CTA3"]
}`;
    }
  } else {
    return `${baseInfo}

Generate Meta Ads (Facebook/Instagram) copy for ${formData.adType} placement with the following specifications:

1. 3 Primary Text variations (recommended up to 125 characters each for best display)
2. 3 Headline variations (recommended up to 40 characters each)
3. 3 Description variations (recommended up to 125 characters each)
4. 1 CTA button suggestion (e.g., "Shop Now", "Learn More", "Sign Up", "Get Offer")

Important:
- Primary text should be engaging and tell a story
- Headlines should be punchy and attention-grabbing
- Descriptions should support the headline
- Use emojis sparingly if appropriate
- Match the ${formData.tone} tone
- For ${formData.adType}: ${
      formData.adType === "stories" || formData.adType === "reels"
        ? "Keep copy shorter and more punchy for vertical format"
        : "Can use slightly longer copy for feed format"
    }

Respond ONLY with this exact JSON structure (no markdown, no code blocks):
{
  "primaryTexts": ["text1", "text2", "text3"],
  "headlines": ["headline1", "headline2", "headline3"],
  "descriptions": ["description1", "description2", "description3"],
  "ctaButton": "CTA Text"
}`;
  }
}

function buildABTestPrompt(
  formData: FormData,
  generatedCopy: GoogleSearchAdOutput | GoogleDisplayAdOutput | MetaAdOutput
): string {
  let copyDetails = "";

  if ("headlines" in generatedCopy && "descriptions" in generatedCopy && "displayPaths" in generatedCopy) {
    copyDetails = `Headlines: ${(generatedCopy as GoogleSearchAdOutput).headlines.join(", ")}
Descriptions: ${(generatedCopy as GoogleSearchAdOutput).descriptions.join(", ")}`;
  } else if ("shortHeadline" in generatedCopy) {
    const displayCopy = generatedCopy as GoogleDisplayAdOutput;
    copyDetails = `Short Headline: ${displayCopy.shortHeadline}
Long Headline: ${displayCopy.longHeadline}
Description: ${displayCopy.description}`;
  } else if ("primaryTexts" in generatedCopy) {
    const metaCopy = generatedCopy as MetaAdOutput;
    copyDetails = `Primary Texts: ${metaCopy.primaryTexts.join(", ")}
Headlines: ${metaCopy.headlines.join(", ")}`;
  }

  return `Based on this ad copy:
${copyDetails}

Product: ${formData.productName}
Target Audience: ${formData.targetAudience}

Generate 3 A/B test variations. For each variation:
1. Pick one element to test (headline, description, CTA, tone)
2. Create an alternative version
3. Explain the hypothesis for why this might perform better

Respond ONLY with this exact JSON structure (no markdown, no code blocks):
{
  "variations": [
    {
      "name": "Test 1 Name",
      "variant": "What element is being tested",
      "originalText": "The original text",
      "variationText": "The new variation",
      "testHypothesis": "Why this might perform better"
    },
    {
      "name": "Test 2 Name",
      "variant": "What element is being tested",
      "originalText": "The original text",
      "variationText": "The new variation",
      "testHypothesis": "Why this might perform better"
    },
    {
      "name": "Test 3 Name",
      "variant": "What element is being tested",
      "originalText": "The original text",
      "variationText": "The new variation",
      "testHypothesis": "Why this might perform better"
    }
  ]
}`;
}

function parseJSON(text: string): unknown {
  // Remove markdown code blocks if present
  let cleanText = text.trim();
  if (cleanText.startsWith("```json")) {
    cleanText = cleanText.slice(7);
  } else if (cleanText.startsWith("```")) {
    cleanText = cleanText.slice(3);
  }
  if (cleanText.endsWith("```")) {
    cleanText = cleanText.slice(0, -3);
  }
  return JSON.parse(cleanText.trim());
}

export async function POST(request: NextRequest) {
  try {
    const formData: FormData = await request.json();

    // Validate required fields
    if (
      !formData.productName ||
      !formData.productDescription ||
      !formData.targetAudience ||
      formData.uniqueSellingPoints.length < 2
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send lead data to Zapier (async, don't wait)
    if (formData.email) {
      sendToZapier(formData);
    }

    // Generate ad copy
    const prompt = buildPrompt(formData);
    const adCopyResponse = await callOpenRouter(prompt);

    let adCopy: GoogleSearchAdOutput | GoogleDisplayAdOutput | MetaAdOutput;

    try {
      adCopy = parseJSON(adCopyResponse) as GoogleSearchAdOutput | GoogleDisplayAdOutput | MetaAdOutput;
    } catch {
      console.error("Failed to parse ad copy response:", adCopyResponse);
      throw new Error("Failed to parse AI response");
    }

    // Generate A/B test suggestions
    const abTestPrompt = buildABTestPrompt(formData, adCopy);
    const abTestResponse = await callOpenRouter(abTestPrompt);

    let abTestData: { variations: ABTestVariation[] };
    try {
      abTestData = parseJSON(abTestResponse) as { variations: ABTestVariation[] };
    } catch {
      console.error("Failed to parse A/B test response:", abTestResponse);
      abTestData = { variations: [] };
    }

    // Collect all text for compliance check
    const allTexts: string[] = [];
    if ("headlines" in adCopy && "descriptions" in adCopy && "displayPaths" in adCopy) {
      const searchAd = adCopy as GoogleSearchAdOutput;
      allTexts.push(...searchAd.headlines, ...searchAd.descriptions);
    } else if ("shortHeadline" in adCopy) {
      const displayAd = adCopy as GoogleDisplayAdOutput;
      allTexts.push(displayAd.shortHeadline, displayAd.longHeadline, displayAd.description);
    } else if ("primaryTexts" in adCopy) {
      const metaAd = adCopy as MetaAdOutput;
      allTexts.push(...metaAd.primaryTexts, ...metaAd.headlines, ...metaAd.descriptions);
    }

    const complianceResult = checkCompliance(allTexts);

    // Build response
    const result: GeneratedAdCopy = {
      abTestSuggestions: abTestData.variations || [],
      complianceResult,
    };

    if (formData.platform === "google") {
      if (formData.adType === "search") {
        result.googleSearchAd = adCopy as GoogleSearchAdOutput;
      } else {
        result.googleDisplayAd = adCopy as GoogleDisplayAdOutput;
      }
    } else {
      result.metaAd = adCopy as MetaAdOutput;
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate ad copy" },
      { status: 500 }
    );
  }
}
