import { TranslationResource } from "./translations";

export type CategoryId = "business_id" | "life_event" | "social_custom";

export interface StyleCategory {
  id: CategoryId;
  labelKey: keyof TranslationResource;
  emoji: string;
  descriptionKey: keyof TranslationResource;
}

export interface StyleDef {
  id: string;
  category: CategoryId;
  labelKey: keyof TranslationResource;
  descriptionKey: keyof TranslationResource;
  emoji: string;
  /** English edit instruction sent to the image model */
  prompt: string;
  /** Overrides the default identity-preservation suffix (e.g. cartoon styles) */
  identityNote?: string;
  /** Styles that support background color selection (ID photos) */
  supportsBgColor?: boolean;
  /** Styles whose results make sense on a print sheet */
  printable?: boolean;
}

export const CATEGORIES: StyleCategory[] = [
  {
    id: "business_id",
    labelKey: "category_business_id",
    emoji: "💼",
    descriptionKey: "category_business_id_desc",
  },
  {
    id: "life_event",
    labelKey: "category_life_event",
    emoji: "❤️",
    descriptionKey: "category_life_event_desc",
  },
  {
    id: "social_custom",
    labelKey: "category_social_custom",
    emoji: "📸",
    descriptionKey: "category_social_custom_desc",
  },
];

export type BgColor = "white" | "blue" | "gray";

export interface BgColorDef {
  id: BgColor;
  labelKey: keyof TranslationResource;
  swatch: string;
  prompt: string;
}

export const BG_COLORS: BgColorDef[] = [
  { id: "white", labelKey: "bg_white", swatch: "#ffffff", prompt: "plain pure white background" },
  { id: "blue", labelKey: "bg_blue", swatch: "#cfe4f7", prompt: "solid soft light blue studio background" },
  { id: "gray", labelKey: "bg_gray", swatch: "#e5e7eb", prompt: "solid light gray studio background" },
];

export const STYLES: StyleDef[] = [
  // ───────── 비즈니스 & ID (business_id) ─────────
  {
    id: "business",
    category: "business_id",
    labelKey: "style_business",
    descriptionKey: "style_business_desc",
    emoji: "👔",
    prompt:
      "Convert the clothing to a professional and clean business blazer, suit and collar shirt. High-end office studio background with soft realistic office lighting.",
  },
  {
    id: "resume",
    category: "business_id",
    labelKey: "style_resume",
    descriptionKey: "style_resume_desc",
    emoji: "📄",
    supportsBgColor: true,
    printable: true,
    prompt:
      "Convert into a clean, neat corporate headshot suitable for a resume. Wear a tidy semi-formal suit jacket or clean smart collar shirt. Plain solid background with soft studio portrait lighting.",
  },
  {
    id: "linkedin",
    category: "business_id",
    labelKey: "style_linkedin",
    descriptionKey: "style_linkedin_desc",
    emoji: "🔗",
    prompt:
      "Convert the clothing to a modern smart-casual corporate attire like a blazer over a neat shirt. Natural warm lighting with soft background bokeh showing a high-end modern office space.",
  },
  {
    id: "passport",
    category: "business_id",
    labelKey: "style_passport",
    descriptionKey: "style_passport_desc",
    emoji: "🛂",
    printable: true,
    prompt:
      "Convert into a compliant passport photo: face directly forward, neutral expression with mouth closed, both eyes open. Hair tidy and off the face. Plain solid pure white background with even flat studio lighting, no shadows.",
  },
  {
    id: "visa",
    category: "business_id",
    labelKey: "style_visa",
    descriptionKey: "style_visa_desc",
    emoji: "🪪",
    printable: true,
    prompt:
      "Convert into a visa compliant photo: face directly forward at the camera with a neutral expression, mouth closed, eyes clearly visible. Solid white background, even studio lighting with no shadows.",
  },
  // ───────── 라이프 & 이벤트 (life_event) ─────────
  {
    id: "wedding",
    category: "life_event",
    labelKey: "style_wedding",
    descriptionKey: "style_wedding_desc",
    emoji: "👰‍♀️",
    prompt:
      "Transform into a beautiful wedding portrait: wear an elegant wedding dress or a clean neat groom's tuxedo. Romantic warm lighting, beautiful soft focus pastel background with delicate flowers.",
  },
  {
    id: "family",
    category: "life_event",
    labelKey: "style_family",
    descriptionKey: "style_family_desc",
    emoji: "🏡",
    prompt:
      "Transform into a warm family portrait style: wear a soft cozy knitted sweater or clean smart casual attire. Warm and friendly studio lighting, comfortable home-like studio background.",
  },
  {
    id: "kids",
    category: "life_event",
    labelKey: "style_kids",
    descriptionKey: "style_kids_desc",
    emoji: "🧸",
    prompt:
      "Transform into a bright, adorable child portrait style: wear colorful neat casual clothes. Bright cheerful lighting, playful and clean studio background with soft pastel tones.",
  },
  {
    id: "dating",
    category: "life_event",
    labelKey: "style_dating",
    descriptionKey: "style_dating_desc",
    emoji: "💖",
    prompt:
      "Transform into a warm, highly attractive boyfriend/girlfriend material portrait. Neat stylish casual clothes (like a knit sweater or casual jacket), gentle warm smile, soft natural outdoor cafe or park background under sunlight.",
  },
  {
    id: "memorial",
    category: "life_event",
    labelKey: "style_memorial",
    descriptionKey: "style_memorial_desc",
    emoji: "🕯️",
    prompt:
      "Convert into a solemn, respectful and calm portrait. Wear a neat dark formal suit or dark tidy clothes. Gentle warm expression with a calm smile. Soft dark gray or light neutral studio background with gentle respectful lighting.",
  },
  // ───────── 소셜 & 커스텀 (social_custom) ─────────
  {
    id: "sns",
    category: "social_custom",
    labelKey: "style_sns",
    descriptionKey: "style_sns_desc",
    emoji: "📸",
    prompt:
      "Transform into a trendy, high-fashion social media profile photo. Wear stylish modern streetwear or casual designer outfit, cool confident expression, trendy aesthetic background with professional lighting.",
  },
  {
    id: "custom",
    category: "social_custom",
    labelKey: "style_custom",
    descriptionKey: "style_custom_desc",
    emoji: "✍️",
    prompt: "",
  },
];

export const DEFAULT_IDENTITY_NOTE =
  "Preserve the person's exact face, identity and features completely unchanged. Photorealistic professional quality.";

export function getStyle(id: string): StyleDef | undefined {
  return STYLES.find((s) => s.id === id);
}

/** Build the final English prompt sent to the model. */
export function buildPrompt(opts: {
  styleId: string;
  bgColor?: BgColor;
  customPrompt?: string;
}): string {
  const { styleId, bgColor, customPrompt } = opts;

  if (styleId === "custom" && customPrompt) {
    return `Edit this portrait photo as follows: ${customPrompt.trim()}. ${DEFAULT_IDENTITY_NOTE}`;
  }

  const style = getStyle(styleId);
  if (!style) {
    return `Professional business headshot. ${DEFAULT_IDENTITY_NOTE}`;
  }

  let prompt = style.prompt;
  if (style.supportsBgColor) {
    const bg = BG_COLORS.find((b) => b.id === (bgColor ?? "white")) ?? BG_COLORS[0];
    prompt += ` Background: ${bg.prompt}.`;
  }
  return `${prompt} ${style.identityNote ?? DEFAULT_IDENTITY_NOTE}`;
}


