import { Contrast, EyeOff, Globe, Moon, RotateCcw, Sun, SunDim, Type } from "lucide-react";
import { AccessibilitySettings, ContrastLevel, FontSizeScale } from "../types";
import { UI_COPY, t } from "../data/translations";

interface AccessibilityControlsProps {
  settings: AccessibilitySettings;
  onChange: (next: AccessibilitySettings) => void;
  onReset: () => void;
}

const FONT_SIZE_OPTIONS: { value: FontSizeScale; label: string }[] = [
  { value: "sm", label: "A-" },
  { value: "md", label: "A" },
  { value: "lg", label: "A+" },
  { value: "xl", label: "A++" },
];

export function AccessibilityControls({
  settings,
  onChange,
  onReset,
}: AccessibilityControlsProps) {
  const lang = settings.language;
  const mono = settings.disableColors;

  const update = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    onChange({ ...settings, [key]: value });
  };

  const contrastOptions: { value: ContrastLevel; label: string }[] = [
    { value: "normal", label: t(UI_COPY.accessibilityBar.contrastNormal, lang) },
    { value: "high", label: t(UI_COPY.accessibilityBar.contrastHigh, lang) },
    { value: "max", label: t(UI_COPY.accessibilityBar.contrastMax, lang) },
  ];

  return (
    <section
      id="accessibility"
      aria-labelledby="a11y-settings-title"
      className={`rounded-2xl border p-5 sm:p-6 shadow-xs ${
        mono
          ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          : "border-indigo-200 dark:border-slate-700 bg-white dark:bg-slate-900"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h2
            id="a11y-settings-title"
            className={`text-lg font-bold ${
              mono ? "text-slate-900 dark:text-slate-100" : "text-indigo-950 dark:text-indigo-100"
            }`}
          >
            {t(UI_COPY.accessibilityBar.title, lang)}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            {t(UI_COPY.accessibilityBar.subtitle, lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t(UI_COPY.accessibilityBar.resetLabel, lang)}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-5">
        {/* Language & Theme */}
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Globe className="w-4 h-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            {t(UI_COPY.accessibilityBar.languageLabel, lang)}
          </span>
          <div
            role="group"
            aria-label={t(UI_COPY.accessibilityBar.languageLabel, lang)}
            className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${
              mono
                ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                : "bg-sky-50 dark:bg-slate-800 border-sky-200 dark:border-slate-700"
            }`}
          >
            <button
              type="button"
              aria-pressed={lang === "mn"}
              onClick={() => update("language", "mn")}
              className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                lang === "mn"
                  ? mono
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-sky-600 text-white shadow-xs"
                  : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
              }`}
            >
              Монгол (MN)
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => update("language", "en")}
              className={`min-h-[44px] px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                lang === "en"
                  ? mono
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-sky-600 text-white shadow-xs"
                  : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
              }`}
            >
              English (EN)
            </button>
          </div>
        </div>

        {/* Light / Dark Mode */}
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            {settings.theme === "dark" ? (
              <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            )}
            {t(UI_COPY.accessibilityBar.themeLabel, lang)}
          </span>
          <div
            role="group"
            aria-label={t(UI_COPY.accessibilityBar.themeLabel, lang)}
            className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border ${
              mono
                ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                : "bg-amber-50 dark:bg-slate-800 border-amber-200 dark:border-slate-700"
            }`}
          >
            <button
              type="button"
              aria-pressed={settings.theme === "light"}
              onClick={() => update("theme", "light")}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                settings.theme === "light"
                  ? mono
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-amber-500 text-slate-950 shadow-xs"
                  : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>{t(UI_COPY.accessibilityBar.light, lang)}</span>
            </button>
            <button
              type="button"
              aria-pressed={settings.theme === "dark"}
              onClick={() => update("theme", "dark")}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                settings.theme === "dark"
                  ? mono
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "bg-indigo-600 text-white shadow-xs"
                  : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>{t(UI_COPY.accessibilityBar.dark, lang)}</span>
            </button>
          </div>
        </div>

        {/* Disable Vibrant Colors Button */}
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <EyeOff className="w-4 h-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            {t(UI_COPY.accessibilityBar.disableColorsLabel, lang)}
          </span>
          <button
            type="button"
            aria-pressed={settings.disableColors}
            onClick={() => update("disableColors", !settings.disableColors)}
            className={`inline-flex items-center justify-between gap-3 min-h-[48px] px-4 py-2.5 text-sm font-bold rounded-xl border transition-colors ${
              settings.disableColors
                ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                : "bg-gradient-to-r from-emerald-100 via-sky-100 to-amber-100 text-slate-900 border-emerald-400 hover:from-emerald-200 hover:to-amber-200 dark:bg-slate-800 dark:from-emerald-950/60 dark:to-sky-950/60 dark:text-emerald-100 dark:border-emerald-600"
            }`}
          >
            <span className="truncate">
              {settings.disableColors
                ? t(UI_COPY.accessibilityBar.colorsDisabledOn, lang)
                : t(UI_COPY.accessibilityBar.colorsDisabledOff, lang)}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-md bg-black/10 dark:bg-white/15 shrink-0">
              {settings.disableColors ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        {/* Contrast Selector */}
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Contrast className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            {t(UI_COPY.accessibilityBar.contrastLabel, lang)}
          </span>
          <div
            role="group"
            aria-label={t(UI_COPY.accessibilityBar.contrastLabel, lang)}
            className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {contrastOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={settings.contrast === opt.value}
                onClick={() => update("contrast", opt.value)}
                className={`min-h-[44px] px-2 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap truncate ${
                  settings.contrast === opt.value
                    ? mono
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "bg-sky-700 text-white shadow-xs"
                    : "text-slate-700 dark:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-700"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Size Selector */}
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Type className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            {t(UI_COPY.accessibilityBar.fontSizeLabel, lang)}
          </span>
          <div
            role="group"
            aria-label={t(UI_COPY.accessibilityBar.fontSizeLabel, lang)}
            className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {FONT_SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={settings.fontSize === opt.value}
                onClick={() => update("fontSize", opt.value)}
                className={`min-h-[44px] px-2 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  settings.fontSize === opt.value
                    ? mono
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "bg-sky-700 text-white shadow-xs"
                    : "text-slate-700 dark:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-700"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Brightness Slider */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="brightness-slider"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              <SunDim className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              {t(UI_COPY.accessibilityBar.brightnessLabel, lang)}
            </label>
            <span className="text-sm font-semibold tabular-nums text-slate-800 dark:text-slate-200">
              {settings.brightness}%
            </span>
          </div>
          <div className="flex items-center min-h-[48px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <input
              id="brightness-slider"
              type="range"
              min={65}
              max={120}
              step={5}
              value={settings.brightness}
              onChange={(e) => update("brightness", Number(e.target.value))}
              className="w-full h-2.5 accent-sky-700 dark:accent-sky-400 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
