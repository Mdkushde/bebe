export type Language = "mn" | "en";

export type ContrastLevel = "normal" | "high" | "max";
export type FontSizeScale = "sm" | "md" | "lg" | "xl";

export interface AccessibilitySettings {
  language: Language;
  theme: "light" | "dark";
  contrast: ContrastLevel;
  brightness: number; // 65 to 120
  fontSize: FontSizeScale;
  disableColors: boolean;
}

export type CenterCategory =
  | "all"
  | "rehabilitation"
  | "children"
  | "vision_hearing"
  | "mobility"
  | "regional";

export type RegionGroup = "all" | "ulaanbaatar" | "west" | "central" | "east" | "south";

export interface BilingualText {
  mn: string;
  en: string;
}

export interface HelpCenter {
  id: string;
  name: BilingualText;
  category: Exclude<CenterCategory, "all">;
  region: Exclude<RegionGroup, "all">;
  isUlaanbaatar: boolean;
  aimagOrDistrict: BilingualText;
  address: BilingualText;
  shortDescription: BilingualText;
  services: {
    mn: string[];
    en: string[];
  };
  accessibilityFeatures: {
    mn: string[];
    en: string[];
  };
  phone: string;
  hours: BilingualText;
  mapPoint: {
    x: number;
    y: number;
  };
  ubPoint?: {
    x: number;
    y: number;
  };
}

export type HandSignCategory =
  | "all"
  | "greetings"
  | "help"
  | "health"
  | "daily";

export type HandIllustrationKey =
  | "wave"
  | "thank_you"
  | "help"
  | "water"
  | "doctor"
  | "center"
  | "pain"
  | "understand"
  | "no_hear"
  | "no_see"
  | "wheelchair"
  | "family"
  | "where"
  | "yes"
  | "no"
  | "good"
  | "calm"
  | "wait";

export interface HandSignEntry {
  id: string;
  word: BilingualText;
  category: Exclude<HandSignCategory, "all">;
  handShape: BilingualText;
  movementStep: BilingualText;
  usageTip: BilingualText;
  illustration: HandIllustrationKey;
}

export interface SurveyOption {
  id: string;
  emoji: string;
  label: BilingualText;
  encouragement: BilingualText;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}
