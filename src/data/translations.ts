import { Language, SurveyOption } from "../types";

export const SURVEY_OPTIONS: SurveyOption[] = [
  {
    id: "loved",
    emoji: "😄",
    label: { mn: "Маш их таалагдлаа", en: "Loved it" },
    encouragement: {
      mn: "Баярлалаа! Танд хэрэгтэй мэдээллийг хялбар хүргэж чадсандаа баяртай байна.",
      en: "Thank you! We are glad this guide felt easy and welcoming for you.",
    },
  },
  {
    id: "helpful",
    emoji: "🙂",
    label: { mn: "Их хэрэгтэй байлаа", en: "Very helpful" },
    encouragement: {
      mn: "Сайхан мэдээ байна! Та төвүүдийн дэлгэрэнгүй дээр дарж байршлыг шууд хараарай.",
      en: "Wonderful! Tap any center description anytime to pinpoint it right on the map.",
    },
  },
  {
    id: "curious",
    emoji: "🤔",
    label: { mn: "Нэмж мэдмээр байна", en: "Want to learn more" },
    encouragement: {
      mn: "Тусламжийн цэсний AI туслахаас хүссэн асуултаа чөлөөтэй асуугаарай.",
      en: "Feel free to open the Help Menu and ask our AI assistant anything you need.",
    },
  },
  {
    id: "neutral",
    emoji: "😐",
    label: { mn: "Дунд зэрэг", en: "It was okay" },
    encouragement: {
      mn: "Санал өгсөнд баярлалаа! Бид цаашид илүү ойлгомжтой болгохоор ажиллах болно.",
      en: "Thank you for sharing! We keep improving clarity and accessibility every day.",
    },
  },
  {
    id: "confusing",
    emoji: "😕",
    label: { mn: "Бага зэрэг төвөгтэй", en: "A bit confusing" },
    encouragement: {
      mn: "Уучлаарай! Дээд талын хүртээмжийн тохиргооноос үсгийн хэмжээг томруулах эсвэл өнгийг бууруулж үзээрэй.",
      en: "Sorry about that! Try increasing font size or using the Help Menu AI assistant for step-by-step guidance.",
    },
  },
  {
    id: "need_help",
    emoji: "💙",
    label: { mn: "Шууд тусламж хэрэгтэй", en: "Need direct support" },
    encouragement: {
      mn: "Та ганцаараа биш шүү. Баруун дээд Тусламжийн цэсээр AI туслахтай холбогдох эсвэл 1800-1200 дугаарт хандана уу.",
      en: "You are not alone. Open the Help Menu to chat with our live assistant or call the national support line 1800-1200.",
    },
  },
];

export const UI_COPY = {
  brandTitle: {
    mn: "Нэг улс, Нэг амь",
    en: "Нэг улс, Нэг амь",
  },
  skipToContent: {
    mn: "Үндсэн агуулга руу шилжих",
    en: "Skip to main content",
  },
  nav: {
    centers: { mn: "Төвүүд", en: "Centers" },
    map: { mn: "Газрын зураг", en: "Map" },
    survey: { mn: "Санал асуулга", en: "Survey" },
    accessibility: { mn: "Хүртээмж", en: "Accessibility" },
  },
  menuButton: {
    mn: "Тусламжийн цэс",
    en: "Help Menu",
  },
  hero: {
    eyebrow: {
      mn: "Монгол Улсын бүх аймаг, дүүргийн дэмжлэгийн сүлжээ",
      en: "Nationwide disability & rehabilitation directory across Mongolia",
    },
    heading: {
      mn: "Нэг улс, Нэг амь — Танд ойр тусламжийн төвүүд",
      en: "Нэг улс, Нэг амь — Accessible support centers near you",
    },
    subtitle: {
      mn: "Улаанбаатар хот болон 21 аймгийн сэргээн засах, хүүхдийн хөгжил, хараа, сонсгол, хөдөлгөөний дэмжлэгийн бүх төвийг нэг дороос хайж, тайлбар дээр даран газрын зураг дээр шууд цэглэн харна уу.",
      en: "Search rehabilitation, special education, vision, hearing, and mobility centers across Ulaanbaatar and all 21 Aimags. Tap any center description to pinpoint its exact location instantly on the map.",
    },
    primaryCta: {
      mn: "Төв хайх",
      en: "Find a center",
    },
    secondaryCta: {
      mn: "Туслах чат ба Дохионы хэл",
      en: "AI Chat & Sign Dictionary",
    },
    stats: {
      centersLabel: { mn: "Нэгдсэн төв", en: "Verified centers" },
      aimagsLabel: { mn: "Аймаг ба Нийслэл", en: "All 21 Aimags + UB" },
      wcagLabel: { mn: "Хүртээмжийн стандарт", en: "Accessibility level" },
      wcagValue: { mn: "WCAG 2.2", en: "WCAG 2.2" },
    },
  },
  accessibilityBar: {
    title: {
      mn: "Хараа ба Хүртээмжийн тохиргоо",
      en: "Accessibility & Visual Comfort Settings",
    },
    subtitle: {
      mn: "Өөрийн нүд болон унших тав тухад нийцүүлэн шууд тохируулна уу.",
      en: "Customize contrast, brightness, font size, theme, and color intensity anytime.",
    },
    languageLabel: { mn: "Хэл", en: "Language" },
    themeLabel: { mn: "Горим", en: "Theme" },
    light: { mn: "Цайвар", en: "Light" },
    dark: { mn: "Харанхуй", en: "Dark" },
    contrastLabel: { mn: "Ялгарал (Contrast)", en: "Contrast" },
    contrastNormal: { mn: "Энгийн", en: "Normal" },
    contrastHigh: { mn: "Өндөр", en: "High" },
    contrastMax: { mn: "Хамгийн өндөр", en: "Maximum" },
    brightnessLabel: { mn: "Гэрэлтүүлэг", en: "Brightness" },
    fontSizeLabel: { mn: "Үсгийн хэмжээ", en: "Font Size" },
    disableColorsLabel: { mn: "Хурц өнгө унтраах", en: "Disable Vibrant Colors" },
    colorsDisabledOn: { mn: "Өнгөгүй горим идэвхтэй", en: "Calm monochrome active" },
    colorsDisabledOff: { mn: "Зөөлөн өнгө идэвхтэй", en: "Soft colors active" },
    resetLabel: { mn: "Анхны байдалд", en: "Reset all" },
  },
  explorer: {
    sectionTitle: {
      mn: "Монгол орны бүх тусламжийн төвүүд",
      en: "All Help & Rehabilitation Centers in Mongolia",
    },
    sectionHint: {
      mn: "Зөвлөмж: Төвийн товч тайлбар дээр дарахад газрын зураг дээрх байршил шууд гэрэлтэн харагдана.",
      en: "Tip: Tap any center's description card to pinpoint and highlight its exact location on the map.",
    },
    searchPlaceholder: {
      mn: "Төвийн нэр, аймаг, дүүрэг, эсвэл үйлчилгээгээр хайх (жнь: Хөвсгөл, тэргэнцэр, сонсгол)...",
      en: "Search every center by name, aimag, district, or service (e.g., Khuvsgul, wheelchair, hearing)...",
    },
    clearSearch: { mn: "Цэвэрлэх", en: "Clear" },
    allCategories: { mn: "Бүгд", en: "All" },
    categories: {
      rehabilitation: { mn: "Сэргээн засах", en: "Rehabilitation" },
      children: { mn: "Хүүхэд ба Боловсрол", en: "Children & School" },
      vision_hearing: { mn: "Хараа ба Сонсгол", en: "Vision & Hearing" },
      mobility: { mn: "Хөдөлгөөн ба Протез", en: "Mobility & Prosthetics" },
      regional: { mn: "Аймгийн салбар төв", en: "Regional Aimag Hubs" },
    },
    regions: {
      all: { mn: "Бүх бүс нутаг", en: "All regions" },
      ulaanbaatar: { mn: "Улаанбаатар", en: "Ulaanbaatar" },
      west: { mn: "Баруун бүс", en: "Western Aimags" },
      central: { mn: "Төв ба Хангай", en: "Central & Khangai" },
      east: { mn: "Зүүн бүс", en: "Eastern Aimags" },
      south: { mn: "Говийн бүс", en: "Gobi Region" },
    },
    resultsCount: {
      mn: "төв олдлоо",
      en: "centers found",
    },
    noResults: {
      mn: "Хайлтад тохирох төв олдсонгүй. Хайлтын үгээ өөрчилж эсвэл 'Бүгд' ангиллыг сонгоно уу.",
      en: "No centers matched your search. Try another keyword or switch back to 'All'.",
    },
    tapToPinpoint: {
      mn: "Газрын зураг дээр цэглэх",
      en: "Pinpoint on map",
    },
    pinnedActive: {
      mn: "Зураг дээр сонгосон",
      en: "Pinned on map",
    },
    servicesHeading: { mn: "Үзүүлэх үйлчилгээ:", en: "Services:" },
    accessibilityHeading: { mn: "Хүртээмж:", en: "Accessibility:" },
    hoursLabel: { mn: "Цагийн хуваарь", en: "Hours" },
    phoneLabel: { mn: "Утас", en: "Phone" },
  },
  map: {
    title: {
      mn: "Шуурхай хүртээмжийн газрын зураг",
      en: "Instant Readable Mongolia Map",
    },
    subtitle: {
      mn: "Газрын зураг шууд ачаалагдана. Цэг дээр эсвэл төвийн тайлбар дээр дарж дэлгэрэнгүйг харна уу.",
      en: "Loads instantly with high-clarity aimag boundaries. Click any pin or center description to inspect.",
    },
    viewNational: {
      mn: "Монгол Улс (Бүх 21 аймаг)",
      en: "All Mongolia (21 Aimags)",
    },
    viewUB: {
      mn: "Улаанбаатар хот (Томруулах)",
      en: "Ulaanbaatar Zoom View",
    },
    pinnedLocationLabel: {
      mn: "Цэглэсэн байршил",
      en: "Pinned Location",
    },
    askAiAboutCenter: {
      mn: "Энэ төвийн талаар AI туслахаас асуух",
      en: "Ask AI Assistant about this center",
    },
  },
  survey: {
    title: {
      mn: "Хөгжилтэй богино санал асуулга",
      en: "Quick & Fun Emoji Survey",
    },
    question: {
      mn: "Энэхүү цахим хөтөч болон төвүүдийн мэдээлэл танд хэрхэн санагдсан бэ? Доорх 6 эможиноос нэгийг сонгоно уу!",
      en: "How did this guide and center finder feel for you today? Pick one of the 6 emojis below!",
    },
    optionalNoteLabel: {
      mn: "Хэрэв хүсвэл сэтгэгдлээ үлдээгээрэй (заавал биш):",
      en: "Optional short note (not required):",
    },
    optionalNotePlaceholder: {
      mn: "Жишээ нь: Дарханы төвийн мэдээлэл их хэрэг боллоо...",
      en: "Example: Finding the Darkhan center was super easy...",
    },
    submitBtn: {
      mn: "Санал илгээх",
      en: "Submit my emoji",
    },
    changeVoteBtn: {
      mn: "Дахин сонгох",
      en: "Pick another emoji",
    },
    communityTitle: {
      mn: "Хэрэглэгчдийн нийт сэтгэгдэл",
      en: "Community mood tally",
    },
    votesUnit: {
      mn: "санал",
      en: "responses",
    },
  },
  menuDrawer: {
    title: {
      mn: "Тусламжийн цэс",
      en: "Support & Accessibility Menu",
    },
    close: { mn: "Хаах", en: "Close" },
    tabChat: {
      mn: "AI Шууд Туслах",
      en: "Live AI Chatbot",
    },
    tabSigns: {
      mn: "Дохионы хэлний толь",
      en: "Hand Sign Dictionary",
    },
    chatWelcome: {
      mn: "Сайн байна уу! Би «Нэг улс, Нэг амь» хөтчийн туслах байна. Танд аль аймаг эсвэл дүүргийн тусламжийн төв хэрэгтэй вэ? Хүссэн асуултаа энгийн үгээр бичээрэй.",
      en: "Hello! I am your live assistant for Нэг улс, Нэг амь. Which aimag, city, or type of support center are you looking for? Ask me anything in simple language.",
    },
    chatSuggestions: {
      mn: [
        "Улаанбаатарт хүүхдийн сэргээн засах төв хаана байдаг вэ?",
        "Хөдөө орон нутагт ямар дэмжлэгийн төвүүд байдаг вэ?",
        "Сэргээн засах төвд очиход ямар бичиг баримт хэрэгтэй вэ?",
      ],
      en: [
        "Where are children's rehabilitation centers in Ulaanbaatar?",
        "Which support centers exist in rural Aimags?",
        "What documents should I bring to a rehabilitation center?",
      ],
    },
    chatInputPlaceholder: {
      mn: "Асуултаа энд бичнэ үү...",
      en: "Type your question here...",
    },
    chatSend: { mn: "Илгээх", en: "Send" },
    chatThinking: { mn: "Хариу бэлдэж байна...", en: "Thinking..." },
    signTitle: {
      mn: "Монгол ба Олон улсын суурь дохионы хэлний толь",
      en: "Everyday Hand Sign Dictionary",
    },
    signSubtitle: {
      mn: "Хурдан харилцахад туслах 18 суурь дохио. Дохио бүр дээр гарын хэлбэр ба хөдөлгөөний энгийн тайлбартай.",
      en: "18 essential everyday and support signs with clear handshape illustrations and step-by-step instructions.",
    },
    signSearchPlaceholder: {
      mn: "Дохио хайх (жнь: туслаач, ус, эмч, баярлалаа)...",
      en: "Search hand signs (e.g., help, water, doctor, thank you)...",
    },
    signCategories: {
      all: { mn: "Бүгд", en: "All" },
      greetings: { mn: "Мэндчилгээ", en: "Greetings" },
      help: { mn: "Яаралтай ба Тусламж", en: "Help & Urgency" },
      health: { mn: "Эрүүл мэнд ба Төв", en: "Health & Center" },
      daily: { mn: "Өдөр тутам", en: "Daily Needs" },
    },
    handShapeLabel: { mn: "Гарын хэлбэр:", en: "Hand shape:" },
    movementLabel: { mn: "Хөдөлгөөн:", en: "Movement:" },
  },
  footer: {
    tagline: {
      mn: "Нэг улс, Нэг амь — Хүн бүрд ээлтэй, хүртээмжтэй Монгол Улс.",
      en: "Нэг улс, Нэг амь — Building an accessible, supportive Mongolia for everyone.",
    },
    hotline: {
      mn: "Нийгмийн халамж, лавлах утас: 1800-1200 · Яаралтай тусламж: 103",
      en: "National Welfare Helpline: 1800-1200 · Emergency Medical: 103",
    },
  },
} as const;

export function t(obj: { mn: string; en: string }, lang: Language): string {
  return obj[lang];
}
