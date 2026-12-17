import { MapPin, Search, X } from "lucide-react";
import { CenterCategory, HelpCenter, Language, RegionGroup } from "../types";
import { UI_COPY, t } from "../data/translations";

interface CenterExplorerProps {
  centers: HelpCenter[];
  selectedCenterId: string;
  onSelectCenter: (center: HelpCenter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  category: CenterCategory;
  onCategoryChange: (cat: CenterCategory) => void;
  region: RegionGroup;
  onRegionChange: (reg: RegionGroup) => void;
  language: Language;
  disableColors: boolean;
}

const CATEGORIES: CenterCategory[] = [
  "all",
  "rehabilitation",
  "children",
  "vision_hearing",
  "mobility",
  "regional",
];

const REGIONS: RegionGroup[] = [
  "all",
  "ulaanbaatar",
  "central",
  "west",
  "east",
  "south",
];

export function CenterExplorer({
  centers,
  selectedCenterId,
  onSelectCenter,
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  region,
  onRegionChange,
  language,
  disableColors,
}: CenterExplorerProps) {
  const getCategoryLabel = (cat: CenterCategory) => {
    if (cat === "all") return t(UI_COPY.explorer.allCategories, language);
    return t(UI_COPY.explorer.categories[cat], language);
  };

  const getCategoryColorClasses = (cat: CenterCategory, active: boolean) => {
    if (disableColors) {
      return active
        ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
        : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700";
    }
    if (!active) {
      return "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700";
    }
    switch (cat) {
      case "rehabilitation":
        return "bg-sky-600 text-white border-sky-600 shadow-xs";
      case "children":
        return "bg-emerald-600 text-white border-emerald-600 shadow-xs";
      case "vision_hearing":
        return "bg-amber-500 text-slate-950 border-amber-500 shadow-xs";
      case "mobility":
        return "bg-indigo-600 text-white border-indigo-600 shadow-xs";
      case "regional":
        return "bg-rose-600 text-white border-rose-600 shadow-xs";
      default:
        return "bg-sky-700 text-white border-sky-700 shadow-xs";
    }
  };

  const getCardAccent = (cat: HelpCenter["category"], isSelected: boolean) => {
    if (disableColors) {
      return isSelected
        ? "border-2 border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-800"
        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600";
    }
    if (isSelected) {
      return "border-2 border-rose-600 dark:border-rose-400 bg-rose-50/80 dark:bg-slate-800 shadow-sm";
    }
    switch (cat) {
      case "rehabilitation":
        return "border-sky-200 dark:border-slate-700 bg-sky-50/55 dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600";
      case "children":
        return "border-emerald-200 dark:border-slate-700 bg-emerald-50/55 dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-600";
      case "vision_hearing":
        return "border-amber-200 dark:border-slate-700 bg-amber-50/60 dark:bg-slate-900 hover:border-amber-400 dark:hover:border-amber-600";
      case "mobility":
        return "border-indigo-200 dark:border-slate-700 bg-indigo-50/55 dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600";
      case "regional":
        return "border-teal-200 dark:border-slate-700 bg-teal-50/55 dark:bg-slate-900 hover:border-teal-400 dark:hover:border-teal-600";
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Search & Filter Controls */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 shadow-xs flex flex-col gap-4 ${
          disableColors
            ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
            : "border-sky-200 dark:border-slate-700 bg-white dark:bg-slate-900"
        }`}
      >
        {/* Search Input */}
        <div className="relative">
          <label htmlFor="center-search-input" className="sr-only">
            {t(UI_COPY.explorer.searchPlaceholder, language)}
          </label>
          <Search
            className="w-5 h-5 text-sky-700 dark:text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="center-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t(UI_COPY.explorer.searchPlaceholder, language)}
            className="w-full min-h-[48px] pl-11 pr-24 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 text-sm sm:text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-600 absolute right-2 top-1/2 -translate-y-1/2"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.explorer.clearSearch, language)}</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter centers by type"
          className="flex flex-wrap gap-1.5"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(cat)}
                className={`min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${getCategoryColorClasses(
                  cat,
                  active
                )}`}
              >
                {getCategoryLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Region Filter + Live Result Count */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {REGIONS.map((reg) => {
              const active = region === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onRegionChange(reg)}
                  className={`min-h-[38px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? disableColors
                        ? "bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900"
                        : "bg-indigo-600 text-white"
                      : "text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {t(UI_COPY.explorer.regions[reg], language)}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-sm font-semibold text-slate-700 dark:text-slate-300 tabular-nums shrink-0"
          >
            {centers.length} {t(UI_COPY.explorer.resultsCount, language)}
          </p>
        </div>
      </div>

      {/* Scrollable Accessible Center List */}
      <div className="flex flex-col gap-3 max-h-[680px] overflow-y-auto pr-1">
        {centers.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
            <p className="text-base text-slate-700 dark:text-slate-300">
              {t(UI_COPY.explorer.noResults, language)}
            </p>
          </div>
        ) : (
          centers.map((center) => {
            const isSelected = center.id === selectedCenterId;
            return (
              <article
                key={center.id}
                className={`rounded-2xl border transition-colors p-4 sm:p-5 ${getCardAccent(
                  center.category,
                  isSelected
                )}`}
              >
                {/* Clean Unboxed Metadata Line (Zero-Pill Rule) */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{t(center.aimagOrDistrict, language)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{getCategoryLabel(center.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{center.phone}</span>
                </div>

                {/* Clickable Title & Description to Pinpoint on Map */}
                <button
                  type="button"
                  onClick={() => onSelectCenter(center)}
                  aria-pressed={isSelected}
                  className="w-full text-left mt-1.5 group rounded-lg focus-visible:outline-offset-4"
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                    {t(center.name, language)}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
                    {t(center.shortDescription, language)}
                  </p>
                </button>

                {/* Services & Pinpoint Action */}
                <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {t(UI_COPY.explorer.servicesHeading, language)}{" "}
                    </span>
                    {center.services[language].join(" · ")}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCenter(center)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? disableColors
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                          : "bg-rose-600 hover:bg-rose-700 text-white"
                        : disableColors
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white"
                    }`}
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isSelected
                        ? t(UI_COPY.explorer.pinnedActive, language)
                        : t(UI_COPY.explorer.tapToPinpoint, language)}
                    </span>
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
