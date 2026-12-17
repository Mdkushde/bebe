import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Language } from "../types";
import { SURVEY_OPTIONS, UI_COPY, t } from "../data/translations";

interface EmojiSurveyProps {
  language: Language;
  disableColors: boolean;
}

const STORAGE_KEY = "neg_uls_neg_ami_survey_tallies_v1";
const USER_VOTE_KEY = "neg_uls_neg_ami_user_vote_v1";

const DEFAULT_TALLIES: Record<string, number> = {
  loved: 24,
  helpful: 18,
  curious: 7,
  neutral: 4,
  confusing: 2,
  need_help: 5,
};

export function EmojiSurvey({ language, disableColors }: EmojiSurveyProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [tallies, setTallies] = useState<Record<string, number>>(DEFAULT_TALLIES);

  useEffect(() => {
    try {
      const savedTallies = localStorage.getItem(STORAGE_KEY);
      if (savedTallies) {
        setTallies({ ...DEFAULT_TALLIES, ...JSON.parse(savedTallies) });
      }
      const savedVote = localStorage.getItem(USER_VOTE_KEY);
      if (savedVote) {
        setSubmittedId(savedVote);
        setSelectedId(savedVote);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;

    const nextTallies = { ...tallies };
    if (submittedId && nextTallies[submittedId] > 0) {
      nextTallies[submittedId] -= 1;
    }
    nextTallies[selectedId] = (nextTallies[selectedId] || 0) + 1;

    setTallies(nextTallies);
    setSubmittedId(selectedId);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTallies));
      localStorage.setItem(USER_VOTE_KEY, selectedId);
    } catch {
      // Ignore storage errors
    }
  };

  const totalVotes = Object.values(tallies).reduce((sum, n) => sum + n, 0);
  const activeOption = SURVEY_OPTIONS.find((o) => o.id === (submittedId || selectedId));

  const getEmojiCardColors = (id: string, isSelected: boolean) => {
    if (disableColors) {
      return isSelected
        ? "border-2 border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-800"
        : "border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800";
    }
    const baseMap: Record<string, string> = {
      loved: isSelected
        ? "border-2 border-amber-600 bg-amber-200 dark:bg-amber-900/60 shadow-sm"
        : "border-amber-300 dark:border-amber-800 bg-amber-100/80 dark:bg-amber-950/40 hover:bg-amber-200/80",
      helpful: isSelected
        ? "border-2 border-emerald-600 bg-emerald-200 dark:bg-emerald-900/60 shadow-sm"
        : "border-emerald-300 dark:border-emerald-800 bg-emerald-100/80 dark:bg-emerald-950/40 hover:bg-emerald-200/80",
      curious: isSelected
        ? "border-2 border-sky-600 bg-sky-200 dark:bg-sky-900/60 shadow-sm"
        : "border-sky-300 dark:border-sky-800 bg-sky-100/80 dark:bg-sky-950/40 hover:bg-sky-200/80",
      neutral: isSelected
        ? "border-2 border-violet-600 bg-violet-200 dark:bg-violet-900/60 shadow-sm"
        : "border-violet-300 dark:border-violet-800 bg-violet-100/80 dark:bg-violet-950/40 hover:bg-violet-200/80",
      confusing: isSelected
        ? "border-2 border-orange-600 bg-orange-200 dark:bg-orange-900/60 shadow-sm"
        : "border-orange-300 dark:border-orange-800 bg-orange-100/80 dark:bg-orange-950/40 hover:bg-orange-200/80",
      need_help: isSelected
        ? "border-2 border-rose-600 bg-rose-200 dark:bg-rose-900/60 shadow-sm"
        : "border-rose-300 dark:border-rose-800 bg-rose-100/80 dark:bg-rose-950/40 hover:bg-rose-200/80",
    };
    return baseMap[id] || baseMap.helpful;
  };

  const getTallyBarColor = (id: string) => {
    if (disableColors) return "bg-slate-700 dark:bg-slate-300";
    const barMap: Record<string, string> = {
      loved: "bg-amber-500 dark:bg-amber-400",
      helpful: "bg-emerald-600 dark:bg-emerald-400",
      curious: "bg-sky-600 dark:bg-sky-400",
      neutral: "bg-violet-600 dark:bg-violet-400",
      confusing: "bg-orange-500 dark:bg-orange-400",
      need_help: "bg-rose-600 dark:bg-rose-400",
    };
    return barMap[id] || "bg-sky-600";
  };

  return (
    <section
      id="survey"
      aria-labelledby="survey-heading"
      className={`rounded-2xl border p-6 sm:p-8 shadow-xs ${
        disableColors
          ? "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          : "border-amber-200 dark:border-slate-700 bg-gradient-to-br from-white via-amber-50/35 to-sky-50/45 dark:from-slate-900 dark:to-slate-900"
      }`}
    >
      <div className="max-w-3xl">
        <h2
          id="survey-heading"
          className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100"
        >
          {t(UI_COPY.survey.title, language)}
        </h2>
        <p className="text-base text-slate-700 dark:text-slate-200 mt-2">
          {t(UI_COPY.survey.question, language)}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
        {/* 6 Fun Emoji Choices */}
        <div
          role="radiogroup"
          aria-label={t(UI_COPY.survey.question, language)}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {SURVEY_OPTIONS.map((option) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setSelectedId(option.id);
                  if (submittedId) {
                    setSubmittedId(null);
                  }
                }}
                className={`flex flex-col items-center justify-center gap-2 min-h-[104px] p-3.5 rounded-2xl border text-center transition-transform duration-150 hover:-translate-y-0.5 ${getEmojiCardColors(
                  option.id,
                  isSelected
                )}`}
              >
                <span className="text-4xl leading-none" aria-hidden="true">
                  {option.emoji}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {t(option.label, language)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Optional Note & Submit */}
        {!submittedId ? (
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex-1">
              <label
                htmlFor="survey-note"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                {t(UI_COPY.survey.optionalNoteLabel, language)}
              </label>
              <input
                id="survey-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t(UI_COPY.survey.optionalNotePlaceholder, language)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm sm:text-base"
              />
            </div>

            <button
              type="submit"
              disabled={!selectedId}
              className={`min-h-[48px] px-6 py-2.5 text-sm sm:text-base font-bold rounded-xl disabled:opacity-45 disabled:cursor-not-allowed text-white transition-colors whitespace-nowrap shrink-0 ${
                disableColors
                  ? "bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {t(UI_COPY.survey.submitBtn, language)}
            </button>
          </div>
        ) : (
          /* Encouraging Confirmation Card */
          <div
            aria-live="polite"
            className={`rounded-xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
              disableColors
                ? "border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
                : "border-emerald-300 dark:border-emerald-700 bg-emerald-100/80 dark:bg-emerald-950/40"
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className={`w-6 h-6 shrink-0 mt-0.5 ${
                  disableColors
                    ? "text-slate-800 dark:text-slate-200"
                    : "text-emerald-700 dark:text-emerald-300"
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeOption?.emoji} {activeOption ? t(activeOption.label, language) : ""}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                  {activeOption ? t(activeOption.encouragement, language) : ""}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedId(null)}
              className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.survey.changeVoteBtn, language)}
            </button>
          </div>
        )}

        {/* Community Tally */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
            <span>{t(UI_COPY.survey.communityTitle, language)}</span>
            <span className="tabular-nums">
              {totalVotes} {t(UI_COPY.survey.votesUnit, language)}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {SURVEY_OPTIONS.map((option) => {
              const count = tallies[option.id] || 0;
              const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
              return (
                <div
                  key={option.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-2.5"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span aria-hidden="true">{option.emoji}</span>
                    <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getTallyBarColor(option.id)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </form>
    </section>
  );
}
