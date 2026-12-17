import { useEffect, useMemo, useState } from "react";
import { Menu, Search } from "lucide-react";
import {
  AccessibilitySettings,
  CenterCategory,
  FontSizeScale,
  HelpCenter,
  RegionGroup,
} from "./types";
import { MONGOLIA_CENTERS } from "./data/centers";
import { UI_COPY, t } from "./data/translations";
import { AccessibilityControls } from "./components/AccessibilityControls";
import { CenterExplorer } from "./components/CenterExplorer";
import { MongoliaMap } from "./components/MongoliaMap";
import { EmojiSurvey } from "./components/EmojiSurvey";
import { HelpMenuModal } from "./components/HelpMenuModal";

const DEFAULT_SETTINGS: AccessibilitySettings = {
  language: "mn",
  theme: "light",
  contrast: "normal",
  brightness: 100,
  fontSize: "md",
  disableColors: false,
};

const A11Y_STORAGE_KEY = "neg_uls_neg_ami_a11y_v1";

const FONT_SIZE_PX: Record<FontSizeScale, string> = {
  sm: "15px",
  md: "17px",
  lg: "20px",
  xl: "23px",
};

const HERO_IMAGE_PATH =
  "/src/assets/images/mongolia_inclusive_center_hero_1797469020958.jpg";

export default function App() {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem(A11Y_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<CenterCategory>("all");
  const [region, setRegion] = useState<RegionGroup>("all");
  const [selectedCenter, setSelectedCenter] = useState<HelpCenter>(
    MONGOLIA_CENTERS[0]
  );
  const [mapView, setMapView] = useState<"national" | "ub">("national");

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<"chat" | "signs">("chat");
  const [queuedAiPrompt, setQueuedAiPrompt] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const lang = settings.language;

  // Apply Accessibility & Theme classes/variables onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.lang = settings.language;
    root.classList.toggle("dark", settings.theme === "dark");
    root.classList.toggle("a11y-monochrome", settings.disableColors);
    root.classList.toggle("a11y-contrast-high", settings.contrast === "high");
    root.classList.toggle("a11y-contrast-max", settings.contrast === "max");

    root.style.fontSize = FONT_SIZE_PX[settings.fontSize];
    root.style.setProperty("--a11y-brightness", `${settings.brightness / 100}`);
    root.style.setProperty(
      "--a11y-contrast",
      settings.contrast === "max"
        ? "1.28"
        : settings.contrast === "high"
        ? "1.14"
        : "1"
    );
    root.style.setProperty("--a11y-grayscale", settings.disableColors ? "1" : "0");

    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MONGOLIA_CENTERS.filter((center) => {
      if (category !== "all" && center.category !== category) return false;
      if (region !== "all" && center.region !== region) return false;
      if (!q) return true;

      const haystack = [
        center.name.mn,
        center.name.en,
        center.aimagOrDistrict.mn,
        center.aimagOrDistrict.en,
        center.address.mn,
        center.address.en,
        center.shortDescription.mn,
        center.shortDescription.en,
        ...center.services.mn,
        ...center.services.en,
        ...center.accessibilityFeatures.mn,
        ...center.accessibilityFeatures.en,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, category, region]);

  const handleSelectCenter = (center: HelpCenter) => {
    setSelectedCenter(center);
    setMapView(center.isUlaanbaatar && center.ubPoint ? "ub" : "national");
    const mapEl = document.getElementById("map-panel");
    if (mapEl && window.innerWidth < 1024) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleAskAiAboutCenter = (center: HelpCenter) => {
    const prompt =
      lang === "mn"
        ? `Надад «${center.name.mn}» (${center.aimagOrDistrict.mn}) төвийн талаар болон очиход анхаарах зүйлс, ямар үйлчилгээ авч болохыг энгийнээр тайлбарлаж өгнө үү.`
        : `Tell me simply what services «${center.name.en}» (${center.aimagOrDistrict.en}) provides and what I should bring when visiting.`;
    setQueuedAiPrompt(prompt);
    setMenuTab("chat");
    setIsMenuOpen(true);
  };

  const mono = settings.disableColors;

  return (
    <div
      className={`min-h-screen flex flex-col text-slate-900 dark:text-slate-100 ${
        mono
          ? "bg-slate-50 dark:bg-[#0e141b]"
          : "bg-gradient-to-b from-sky-50 via-emerald-50/35 to-amber-50/45 dark:from-[#0e141b] dark:via-[#111923] dark:to-[#0e141b]"
      }`}
    >
      {/* WCAG 2.2 Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-3 focus:rounded-xl focus:bg-sky-800 focus:text-white focus:font-semibold"
      >
        {t(UI_COPY.skipToContent, lang)}
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-sm ${
          mono
            ? "border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95"
            : "border-sky-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <a
            href="#top"
            className={`font-display text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 ${
              mono
                ? "text-slate-900 dark:text-slate-100"
                : "text-sky-900 dark:text-sky-200"
            }`}
          >
            {t(UI_COPY.brandTitle, lang)}
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700 dark:text-slate-200"
          >
            <a
              href="#centers"
              className="hover:text-sky-700 dark:hover:text-sky-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.centers, lang)}
            </a>
            <a
              href="#map-panel"
              className="hover:text-emerald-700 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.map, lang)}
            </a>
            <a
              href="#survey"
              className="hover:text-amber-700 dark:hover:text-amber-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.survey, lang)}
            </a>
            <a
              href="#accessibility"
              className="hover:text-violet-700 dark:hover:text-violet-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.accessibility, lang)}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action Menu Button (AI Live Chatbot + Hand Sign Dictionary) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs ${
              mono
                ? "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.menuButton, lang)}</span>
          </button>
        </div>
      </header>

      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-10"
      >
        {/* Warm & Vibrant Kid-Friendly Hero Split */}
        <section
          id="top"
          aria-labelledby="hero-heading"
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl p-6 sm:p-8 border ${
            mono
              ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
              : "border-sky-200 dark:border-slate-700 bg-gradient-to-br from-sky-100/90 via-white to-amber-100/80 dark:from-sky-950/60 dark:via-slate-900 dark:to-indigo-950/60"
          }`}
        >
          <div className="lg:col-span-7 flex flex-col justify-center gap-5">
            <p
              className={`text-xs sm:text-sm font-bold ${
                mono
                  ? "text-slate-700 dark:text-slate-300"
                  : "text-emerald-800 dark:text-emerald-300"
              }`}
            >
              {t(UI_COPY.hero.eyebrow, lang)}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.18] max-w-2xl"
              style={{ textWrap: "balance" }}
            >
              {t(UI_COPY.hero.heading, lang)}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 max-w-2xl leading-relaxed">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#centers"
                className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm sm:text-base font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs ${
                  mono
                    ? "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    : "bg-sky-600 hover:bg-sky-700 text-white"
                }`}
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMenuTab("signs");
                  setIsMenuOpen(true);
                }}
                className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm sm:text-base font-bold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                  mono
                    ? "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                    : "border-amber-400 bg-amber-300 hover:bg-amber-400 text-slate-950 dark:border-amber-600 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950"
                }`}
              >
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              </button>
            </div>
          </div>

          <div
            className={`lg:col-span-5 rounded-2xl overflow-hidden border min-h-[240px] ${
              mono
                ? "border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900"
                : "border-sky-300 dark:border-slate-700 bg-sky-100 dark:bg-slate-900 shadow-sm"
            }`}
          >
            {!heroImgFailed ? (
              <img
                src={HERO_IMAGE_PATH}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                alt={
                  lang === "mn"
                    ? "Тэргэнцэрийн налуу зам, ногоон ургамалтай гэрэлтэй Монголын сэргээн засах төвийн зураглал"
                    : "Warm illustration of an inclusive accessibility and rehabilitation center in Mongolia with gentle ramps and daylight"
                }
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] flex items-center justify-center p-6 text-center bg-gradient-to-br from-sky-200 to-amber-100 dark:from-slate-800 dark:to-slate-900">
                <span className="font-display text-2xl font-semibold text-slate-800 dark:text-slate-100">
                  {t(UI_COPY.brandTitle, lang)}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Full-Width Vibrant Coverage Strip */}
        <section
          aria-label="Coverage overview"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div
            className={`rounded-2xl border p-5 flex flex-col gap-1 ${
              mono
                ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                : "border-sky-300 dark:border-sky-800 bg-sky-100/90 dark:bg-sky-950/50"
            }`}
          >
            <span
              className={`text-xs font-bold ${
                mono ? "text-slate-600 dark:text-slate-300" : "text-sky-900 dark:text-sky-200"
              }`}
            >
              {t(UI_COPY.hero.stats.centersLabel, lang)}
            </span>
            <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {MONGOLIA_CENTERS.length}
            </span>
          </div>
          <div
            className={`rounded-2xl border p-5 flex flex-col gap-1 ${
              mono
                ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                : "border-emerald-300 dark:border-emerald-800 bg-emerald-100/90 dark:bg-emerald-950/50"
            }`}
          >
            <span
              className={`text-xs font-bold ${
                mono
                  ? "text-slate-600 dark:text-slate-300"
                  : "text-emerald-900 dark:text-emerald-200"
              }`}
            >
              {t(UI_COPY.hero.stats.aimagsLabel, lang)}
            </span>
            <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              21 + UB
            </span>
          </div>
          <div
            className={`rounded-2xl border p-5 flex flex-col gap-1 ${
              mono
                ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                : "border-violet-300 dark:border-violet-800 bg-violet-100/90 dark:bg-violet-950/50"
            }`}
          >
            <span
              className={`text-xs font-bold ${
                mono
                  ? "text-slate-600 dark:text-slate-300"
                  : "text-violet-900 dark:text-violet-200"
              }`}
            >
              {t(UI_COPY.hero.stats.wcagLabel, lang)}
            </span>
            <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {t(UI_COPY.hero.stats.wcagValue, lang)} AA/AAA
            </span>
          </div>
        </section>

        {/* Accessibility & Language Control Deck */}
        <AccessibilityControls
          settings={settings}
          onChange={setSettings}
          onReset={() => setSettings(DEFAULT_SETTINGS)}
        />

        {/* Nationwide Center Directory + Instant Interactive Map */}
        <section id="centers" aria-labelledby="explorer-heading" className="flex flex-col gap-5">
          <div>
            <h2
              id="explorer-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100"
            >
              {t(UI_COPY.explorer.sectionTitle, lang)}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-1.5">
              {t(UI_COPY.explorer.sectionHint, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6">
              <CenterExplorer
                centers={filteredCenters}
                selectedCenterId={selectedCenter.id}
                onSelectCenter={handleSelectCenter}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                category={category}
                onCategoryChange={setCategory}
                region={region}
                onRegionChange={setRegion}
                language={lang}
                disableColors={settings.disableColors}
              />
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-20">
              <MongoliaMap
                centers={filteredCenters.length > 0 ? filteredCenters : MONGOLIA_CENTERS}
                selectedCenter={selectedCenter}
                onSelectCenter={handleSelectCenter}
                mapView={mapView}
                onChangeMapView={setMapView}
                language={lang}
                disableColors={settings.disableColors}
                onAskAiAboutCenter={handleAskAiAboutCenter}
              />
            </div>
          </div>
        </section>

        {/* Fun 6-Emoji Survey */}
        <EmojiSurvey language={lang} disableColors={settings.disableColors} />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
          <p className="font-medium text-slate-800 dark:text-slate-200">
            {t(UI_COPY.footer.tagline, lang)}
          </p>
          <p className="tabular-nums">{t(UI_COPY.footer.hotline, lang)}</p>
        </div>
      </footer>

      {/* Menu Modal: Live AI Chatbot + Hand Sign Dictionary */}
      <HelpMenuModal
        isOpen={isMenuOpen}
        activeTab={menuTab}
        onChangeTab={setMenuTab}
        onClose={() => setIsMenuOpen(false)}
        language={lang}
        disableColors={settings.disableColors}
        selectedCenter={selectedCenter}
        queuedPrompt={queuedAiPrompt}
        onClearQueuedPrompt={() => setQueuedAiPrompt(null)}
      />
    </div>
  );
}
