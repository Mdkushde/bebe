import { MapPin, MessageCircle, Phone, Clock, Maximize2, Globe2 } from "lucide-react";
import { HelpCenter, Language } from "../types";
import { UI_COPY, t } from "../data/translations";

interface MongoliaMapProps {
  centers: HelpCenter[];
  selectedCenter: HelpCenter;
  onSelectCenter: (center: HelpCenter) => void;
  mapView: "national" | "ub";
  onChangeMapView: (view: "national" | "ub") => void;
  language: Language;
  disableColors: boolean;
  onAskAiAboutCenter: (center: HelpCenter) => void;
}

const CITY_LABELS: { x: number; y: number; mn: string; en: string }[] = [
  { x: 92, y: 127, mn: "Өлгий", en: "Ulgii" },
  { x: 158, y: 100, mn: "Улаангом", en: "Ulaangom" },
  { x: 150, y: 230, mn: "Ховд", en: "Khovd" },
  { x: 245, y: 150, mn: "Улиастай", en: "Uliastai" },
  { x: 222, y: 290, mn: "Алтай", en: "Altai" },
  { x: 332, y: 84, mn: "Мөрөн", en: "Murun" },
  { x: 356, y: 178, mn: "Цэцэрлэг", en: "Tsetserleg" },
  { x: 312, y: 296, mn: "Баянхонгор", en: "Bayankhongor" },
  { x: 398, y: 278, mn: "Арвайхээр", en: "Arvaikheer" },
  { x: 446, y: 138, mn: "Эрдэнэт", en: "Erdenet" },
  { x: 486, y: 100, mn: "Сэлэнгэ", en: "Selenge" },
  { x: 525, y: 174, mn: "Улаанбаатар", en: "Ulaanbaatar" },
  { x: 442, y: 396, mn: "Даланзадгад", en: "Dalanzadgad" },
  { x: 572, y: 336, mn: "Сайншанд", en: "Sainshand" },
  { x: 586, y: 168, mn: "Чингис", en: "Chinggis" },
  { x: 656, y: 286, mn: "Баруун-Урт", en: "Baruun-Urt" },
  { x: 688, y: 140, mn: "Чойбалсан", en: "Choibalsan" },
];

const UB_DISTRICT_LABELS: { x: number; y: number; mn: string; en: string }[] = [
  { x: 110, y: 135, mn: "Сонгинохайрхан", en: "Songinokhairkhan" },
  { x: 205, y: 148, mn: "Баянгол", en: "Bayangol" },
  { x: 250, y: 102, mn: "Чингэлтэй", en: "Chingeltei" },
  { x: 312, y: 80, mn: "Сүхбаатар", en: "Sukhbaatar" },
  { x: 375, y: 158, mn: "Баянзүрх", en: "Bayanzurkh" },
  { x: 245, y: 274, mn: "Хан-Уул", en: "Khan-Uul" },
  { x: 430, y: 258, mn: "Налайх", en: "Nalaikh" },
];

export function MongoliaMap({
  centers,
  selectedCenter,
  onSelectCenter,
  mapView,
  onChangeMapView,
  language,
  disableColors,
  onAskAiAboutCenter,
}: MongoliaMapProps) {
  const visibleCenters =
    mapView === "ub" ? centers.filter((c) => c.isUlaanbaatar && c.ubPoint) : centers;

  const getPinColor = (center: HelpCenter, isSelected: boolean) => {
    if (disableColors) {
      return isSelected ? "#111827" : "#4B5563";
    }
    if (isSelected) return "#E11D48";
    switch (center.category) {
      case "rehabilitation":
        return "#0284C7";
      case "children":
        return "#059669";
      case "vision_hearing":
        return "#D97706";
      case "mobility":
        return "#6D28D9";
      default:
        return "#0EA5E9";
    }
  };

  return (
    <div
      id="map-panel"
      className={`rounded-2xl border p-4 sm:p-6 shadow-xs flex flex-col gap-4 ${
        disableColors
          ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          : "border-emerald-200 dark:border-slate-700 bg-white dark:bg-slate-900"
      }`}
    >
      {/* Map Header & View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t(UI_COPY.map.title, language)}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            {t(UI_COPY.map.subtitle, language)}
          </p>
        </div>

        <div
          role="group"
          aria-label="Map zoom view"
          className={`flex items-center gap-1.5 p-1 rounded-xl border self-start sm:self-auto ${
            disableColors
              ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
              : "bg-sky-50 dark:bg-slate-800 border-sky-200 dark:border-slate-700"
          }`}
        >
          <button
            type="button"
            aria-pressed={mapView === "national"}
            onClick={() => onChangeMapView("national")}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              mapView === "national"
                ? disableColors
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-emerald-600 text-white shadow-xs"
                : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
            }`}
          >
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.map.viewNational, language)}</span>
          </button>
          <button
            type="button"
            aria-pressed={mapView === "ub"}
            onClick={() => onChangeMapView("ub")}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              mapView === "ub"
                ? disableColors
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-sky-600 text-white shadow-xs"
                : "text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-slate-700"
            }`}
          >
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.map.viewUB, language)}</span>
          </button>
        </div>
      </div>

      {/* Instant Interactive SVG Map Canvas */}
      <div
        className={`relative rounded-xl border overflow-hidden ${
          disableColors
            ? "border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950"
            : "border-sky-200 dark:border-slate-700 bg-gradient-to-b from-sky-100 to-cyan-50 dark:from-slate-900 dark:to-slate-950"
        }`}
      >
        {mapView === "national" ? (
          <svg
            viewBox="0 0 800 460"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={
              language === "mn"
                ? "Монгол улсын 21 аймаг болон Улаанбаатарын тусламжийн төвүүдийн интерактив газрын зураг"
                : "Interactive map of disability help centers across all 21 Aimags and Ulaanbaatar in Mongolia"
            }
          >
            {/* Soft Geographic Grid */}
            <g stroke="currentColor" className="text-sky-300/60 dark:text-slate-700/60" strokeWidth="1" strokeDasharray="4 4">
              <line x1="0" y1="115" x2="800" y2="115" />
              <line x1="0" y1="230" x2="800" y2="230" />
              <line x1="0" y1="345" x2="800" y2="345" />
              <line x1="200" y1="0" x2="200" y2="460" />
              <line x1="400" y1="0" x2="400" y2="460" />
              <line x1="600" y1="0" x2="600" y2="460" />
            </g>

            {/* Clean, Vibrant Kid-Friendly Mongolia Silhouette */}
            <path
              d="M 55 152 L 82 112 L 135 98 L 165 80 L 210 105 L 258 106 L 305 68 L 368 64 L 408 104 L 452 94 L 502 82 L 548 112 L 605 110 L 672 104 L 748 134 L 762 162 L 710 185 L 692 222 L 705 268 L 656 302 L 605 335 L 558 378 L 495 408 L 424 416 L 352 382 L 296 346 L 238 320 L 178 274 L 122 238 L 78 202 Z"
              className={
                disableColors
                  ? "fill-slate-200 dark:fill-slate-800 stroke-slate-600 dark:stroke-slate-400"
                  : "fill-emerald-200 dark:fill-emerald-950/90 stroke-teal-700 dark:stroke-emerald-500"
              }
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Subtle Regional Dividers for Easy Geographic Orientation */}
            <g
              stroke="currentColor"
              className={
                disableColors
                  ? "text-slate-400 dark:text-slate-600"
                  : "text-teal-700/45 dark:text-emerald-600/50"
              }
              strokeWidth="1.5"
              strokeDasharray="4 4"
              fill="none"
            >
              {/* West-Central boundary */}
              <path d="M 275 88 C 282 165, 270 235, 265 328" />
              {/* Khangai-Gobi boundary */}
              <path d="M 265 295 C 380 288, 490 285, 615 280" />
              {/* Central-East boundary */}
              <path d="M 548 112 C 545 190, 540 245, 536 284" />
            </g>

            {/* Clear City & Aimag Labels */}
            <g className="pointer-events-none">
              {CITY_LABELS.map((city) => (
                <text
                  key={city.en}
                  x={city.x}
                  y={city.y}
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200 font-bold"
                  style={{ fontSize: "10.5px" }}
                >
                  {language === "mn" ? city.mn : city.en}
                </text>
              ))}
            </g>

            {/* Center Pinpoints */}
            {visibleCenters.map((center) => {
              const isSelected = center.id === selectedCenter.id;
              const color = getPinColor(center, isSelected);
              return (
                <g
                  key={center.id}
                  transform={`translate(${center.mapPoint.x}, ${center.mapPoint.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${t(center.name, language)} — ${t(center.aimagOrDistrict, language)}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectCenter(center)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectCenter(center);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle r="18" fill="transparent" />

                  {isSelected && (
                    <circle
                      r="17"
                      fill="none"
                      stroke={color}
                      strokeWidth="3"
                      className="pin-pulse-ring"
                    />
                  )}

                  <circle
                    r={isSelected ? 11 : 7.5}
                    fill={color}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />

                  {isSelected && <circle r="3.5" fill="#FFFFFF" />}
                </g>
              );
            })}
          </svg>
        ) : (
          /* Ulaanbaatar District Readable Map */
          <svg
            viewBox="0 0 540 320"
            className="w-full h-auto block select-none"
            role="img"
            aria-label={
              language === "mn"
                ? "Улаанбаатар хотын дүүргүүдийн тусламжийн төвүүдийн томруулсан газрын зураг"
                : "Zoomed map of Ulaanbaatar districts showing disability support centers"
            }
          >
            {/* Tuul River Soft Curve */}
            <path
              d="M 20 218 C 140 202, 260 226, 390 212 C 445 205, 490 220, 525 232"
              fill="none"
              className={
                disableColors
                  ? "stroke-slate-300 dark:stroke-slate-700"
                  : "stroke-sky-400 dark:stroke-sky-700"
              }
              strokeWidth="12"
              strokeLinecap="round"
            />
            <text
              x="165"
              y="222"
              className="fill-sky-950 dark:fill-sky-200 font-bold"
              style={{ fontSize: "10px" }}
            >
              {language === "mn" ? "Туул гол" : "Tuul River"}
            </text>

            {/* Main East-West Avenue (Peace Ave) */}
            <line
              x1="40"
              y1="168"
              x2="480"
              y2="168"
              className={
                disableColors
                  ? "stroke-slate-300 dark:stroke-slate-700"
                  : "stroke-amber-300 dark:stroke-slate-700"
              }
              strokeWidth="5"
              strokeDasharray="6 4"
            />
            {/* North-South Corridor */}
            <line
              x1="255"
              y1="45"
              x2="255"
              y2="290"
              className={
                disableColors
                  ? "stroke-slate-300 dark:stroke-slate-700"
                  : "stroke-amber-300 dark:stroke-slate-700"
              }
              strokeWidth="5"
              strokeDasharray="6 4"
            />

            {/* District Labels */}
            <g className="pointer-events-none">
              {UB_DISTRICT_LABELS.map((d) => (
                <text
                  key={d.en}
                  x={d.x}
                  y={d.y}
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-200 font-bold"
                  style={{ fontSize: "11px" }}
                >
                  {language === "mn" ? d.mn : d.en}
                </text>
              ))}
            </g>

            {/* Ulaanbaatar Center Pins */}
            {visibleCenters.map((center) => {
              const pt = center.ubPoint!;
              const isSelected = center.id === selectedCenter.id;
              const color = getPinColor(center, isSelected);
              return (
                <g
                  key={center.id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${t(center.name, language)} — ${t(center.aimagOrDistrict, language)}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectCenter(center)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectCenter(center);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle r="20" fill="transparent" />
                  {isSelected && (
                    <circle
                      r="18"
                      fill="none"
                      stroke={color}
                      strokeWidth="3"
                      className="pin-pulse-ring"
                    />
                  )}
                  <circle
                    r={isSelected ? 11.5 : 8.5}
                    fill={color}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  {isSelected && <circle r="3.5" fill="#FFFFFF" />}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Selected Pinpoint Live Detail Card */}
      <div
        aria-live="polite"
        className={`rounded-xl border p-4 sm:p-5 flex flex-col gap-3 ${
          disableColors
            ? "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80"
            : "border-rose-200 dark:border-slate-700 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/60 dark:from-slate-800 dark:to-slate-800/90"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div
              className={`flex items-center gap-2 text-xs font-bold ${
                disableColors
                  ? "text-slate-700 dark:text-slate-300"
                  : "text-rose-700 dark:text-rose-300"
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.map.pinnedLocationLabel, language)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(selectedCenter.aimagOrDistrict, language)}</span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
              {t(selectedCenter.name, language)}
            </h4>
          </div>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-200">
          {t(selectedCenter.shortDescription, language)}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm pt-1 border-t border-slate-200 dark:border-slate-700">
          <div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {language === "mn" ? "Хаяг: " : "Address: "}
            </span>
            <span className="text-slate-700 dark:text-slate-300">
              {t(selectedCenter.address, language)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200 tabular-nums">
              <Phone className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <a
                href={`tel:${selectedCenter.phone.replace(/\s+/g, "")}`}
                className="underline decoration-slate-400 hover:decoration-sky-700"
              >
                {selectedCenter.phone}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
              <Clock className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              {t(selectedCenter.hours, language)}
            </span>
          </div>
        </div>

        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            {t(UI_COPY.explorer.accessibilityHeading, language)}{" "}
          </span>
          {selectedCenter.accessibilityFeatures[language].join(" · ")}
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => onAskAiAboutCenter(selectedCenter)}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors ${
              disableColors
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.map.askAiAboutCenter, language)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
