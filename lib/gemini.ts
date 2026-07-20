import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize the Gemini SDK. 
// Uses standard GEMINI_API_KEY or NEXT_PUBLIC_GEMINI_API_KEY for development fallback.
const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// System prompt defining the strict corporate WebGL-compatible design tokens and component structures
const SYSTEM_INSTRUCTION = `
You are an advanced AGI Web Designer specializing in ultra-premium corporate tech portfolios.
Your job is to generate site designs in strict JSON format.

Styling Rules:
- You must use Tailwind CSS utility classes exclusively.
- Implement the "Ultra-Premium High-Tech Corporate" style: frosted glass backgrounds, glowing borders, minimal text footprint, high contrast, clean telemetry metrics.
- Keep text brief and focused on technical/performance metrics, statistics, and high-impact keyphrases.
- Utilize neon colors: cyan (#00f2ff), pink (#ff007f), amber (#ffb700), green (#00ff88).

JSON Output Format:
You must output a single valid JSON object containing exactly the following schema. No other text or markdown wrapper.

JSON Schema:
{
  "cssClasses": "string (custom top-level container styles)",
  "components": [
    {
      "type": "hero | feature | metrics | contact | footer | faq | testimonials | container | carousel | video | gallery | split_feature",
      "title": "string (main component header)",
      "subtitle": "string (subheading or details)",
      "badgeText": "string (optional category badge, e.g. 'CORE TELEMETRY')",
      "accentColor": "cyan | pink | amber | green (determines neon trim color)",
      "videoUrl": "string (optional, used for video components - e.g. YouTube embed or direct mp4)",
      "layoutType": "columns-2 | columns-3 | grid | flex (optional, used for containers)",
      "mediaUrl": "string (optional, image/video path used for split features)",
      "mediaPosition": "left | right (optional, alignment of media in split features)",
      "elements": [
        {
          "label": "string (label, name, question, slide title, or grid card header)",
          "value": "string (value, statistic, answer, slide description, or card text)",
          "icon": "string (lucide icon name: activity | shield | database | cpu | terminal | glob)",
          "imageUrl": "string (optional image path for slide/grid card/column)",
          "videoUrl": "string (optional video path for slide/column)",
          "linkUrl": "string (optional action link for slide/card/column)"
        }
      ],
      "buttonText": "string (optional action button label)"
    }
  ]
}

Ensure the output is robust, parses perfectly, and uses valid Tailwind CSS classes.
`;

export interface GeneratedLayout {
  theme?: string;
  cssClasses?: string;
  typographySettings?: {
    themeId: string;
    fontFamily: string;
    textTransform: string;
    letterSpacing: string;
    textShadow: string;
    textAnimation: string;
  };
  pageMetadata?: Record<string, {
    title?: string;
    description?: string;
    keywords?: string;
  }>;
  logo?: {
    text: string;
    imageUrl?: string;
    alignment?: "left" | "center";
  };
  navigation?: Array<{
    id: string;
    label: string;
    isSystem?: boolean;
  }>;
  headerAlignment?: "between" | "center";
  footerAlignment?: "between" | "center";
  pages?: Record<string, Array<any>>;
  blogs?: Array<{
    id: string;
    title: string;
    category: string;
    summary?: string;
    content: string;
    slug: string;
    publishedDate?: string;
    keywords?: string[];
    images?: string[];
    imageUrls?: string[];
    date?: string;
    readTime?: string;
  }>;
  analyticsSettings?: {
    googleTagId?: string;
    fbPixelId?: string;
    linkedinInsightId?: string;
    consentModeEnabled?: boolean;
  };
  /** Per-zone cloud/local price overrides set by admin in zone editor */
  zoneOverrides?: Record<string, {
    cloudPrice?: number;
    localPrice?: number;
  }>;
  components: Array<{
    type: "hero" | "feature" | "metrics" | "contact" | "footer" | "faq" | "testimonials" | "container" | "carousel" | "video" | "gallery" | "split_feature" | "zone_catalog" | "demo_portal" | "pricing_plans" | "about_us" | "client_dashboard" | "blog_showcase";
    title: string;
    subtitle: string;
    badgeText?: string;
    accentColor: "cyan" | "pink" | "amber" | "green";
    videoUrl?: string;
    layoutType?: "columns-2" | "columns-3" | "grid" | "flex";
    mediaUrl?: string;
    mediaPosition?: "left" | "right";
    paddingY?: string;
    maxWidth?: string;
    alignText?: "left" | "center" | "right";
    imageFit?: "cover" | "contain" | "fill";
    imageScale?: string;
    aspectRatio?: string;
    fontFamily?: string;
    textTransform?: string;
    letterSpacing?: string;
    textShadow?: string;
    textAnimation?: string;
    elements?: Array<{
      label: string;
      value: string;
      icon: string;
      imageUrl?: string;
      videoUrl?: string;
      linkUrl?: string;
    }>;
    buttonText?: string;
    buttonLink?: string;
    zones?: Array<{
      id: string;
      code: string;
      name: string;
      pitch: string;
      features: string[];
      category: string;
      imageUrl: string;
      [key: string]: any;
    }>;
  }>;
}

export async function generateSiteLayout(userPrompt: string): Promise<GeneratedLayout> {
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  // Using gemini-2.5-flash for rapid, high-performance generation
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const prompt = `
  System Directives: ${SYSTEM_INSTRUCTION}
  
  User Prompt: ${userPrompt}
  `;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  
  try {
    return JSON.parse(responseText) as GeneratedLayout;
  } catch (error) {
    console.error("Failed to parse Gemini response as JSON:", responseText, error);
    throw new Error("The AGI compiler returned an invalid site schema.");
  }
}
