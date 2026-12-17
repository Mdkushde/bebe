import { HandIllustrationKey } from "../types";

interface HandSignIllustrationProps {
  kind: HandIllustrationKey;
}

export function HandSignIllustration({ kind }: HandSignIllustrationProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      className="w-20 h-20 shrink-0 rounded-xl bg-sky-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
      aria-hidden="true"
    >
      {/* Subtle Movement Arrow Accent */}
      {kind === "wave" && (
        <g>
          <path d="M 32 58 L 32 30 C 32 27 36 27 36 30 L 36 44 L 39 24 C 39 21 43 21 43 24 L 43 43 L 46 25 C 46 22 50 22 50 25 L 50 44 L 53 31 C 53 28 57 28 57 31 L 57 54 C 57 62 50 67 42 67 C 35 67 32 62 32 58 Z" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 20 26 Q 14 34 20 42" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 67 26 Q 73 34 67 42" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {kind === "thank_you" && (
        <g>
          <circle cx="44" cy="24" r="10" className="fill-slate-200 dark:fill-slate-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 35 42 L 54 34 L 57 42 L 42 54 Z" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 48 49 L 62 64 M 56 64 L 62 64 L 62 58" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "help" && (
        <g>
          <rect x="24" y="54" width="40" height="10" rx="4" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 34 52 L 34 38 L 41 38 L 41 26 C 41 22 47 22 47 26 L 47 38 L 54 38 L 54 52 Z" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 44 20 L 44 10 M 39 15 L 44 10 L 49 15" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "water" && (
        <g>
          <path d="M 30 62 L 30 46 L 35 24 L 40 44 L 44 22 L 48 44 L 53 24 L 58 46 L 58 62 Z" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 65 26 C 65 26 71 33 71 37 A 6 6 0 1 1 59 37 C 59 33 65 26 65 26 Z" className="fill-sky-600 dark:fill-sky-400" />
        </g>
      )}
      {kind === "doctor" && (
        <g>
          <rect x="20" y="48" width="48" height="14" rx="6" className="fill-slate-200 dark:fill-slate-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 36 26 L 52 26 L 48 48 L 40 48 Z" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 64 20 V 32 M 58 26 H 70" strokeWidth="3" className="stroke-rose-700 dark:stroke-rose-400" strokeLinecap="round" />
        </g>
      )}
      {kind === "center" && (
        <g>
          <path d="M 20 46 L 44 22 L 68 46" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 26 46 V 66 M 62 46 V 66" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="3" strokeLinecap="round" />
          <rect x="38" y="50" width="12" height="16" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
        </g>
      )}
      {kind === "pain" && (
        <g>
          <path d="M 16 44 H 36" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="5" strokeLinecap="round" />
          <path d="M 72 44 H 52" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="5" strokeLinecap="round" />
          <path d="M 44 26 L 46 36 L 54 33 L 48 42 L 54 50 L 45 48 L 44 58 L 42 48 L 34 50 L 40 42 L 34 33 L 42 36 Z" className="fill-rose-600 dark:fill-rose-400" />
        </g>
      )}
      {kind === "understand" && (
        <g>
          <circle cx="38" cy="36" r="14" className="fill-slate-200 dark:fill-slate-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 58 58 V 30" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" strokeLinecap="round" />
          <path d="M 58 22 V 14 M 50 24 L 46 18 M 66 24 L 70 18" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {kind === "no_hear" && (
        <g>
          <path d="M 32 28 C 24 28 22 40 28 46 C 31 49 30 56 35 56" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="3" strokeLinecap="round" />
          <path d="M 36 40 Q 48 40 56 54" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="56" r="5" className="fill-amber-300 dark:fill-amber-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
        </g>
      )}
      {kind === "no_see" && (
        <g>
          <path d="M 22 34 Q 44 22 66 34 Q 44 46 22 34 Z" className="fill-slate-200 dark:fill-slate-600 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <circle cx="44" cy="34" r="5" className="fill-slate-800 dark:fill-slate-200" />
          <path d="M 38 64 L 41 44 M 50 64 L 47 44" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}
      {kind === "wheelchair" && (
        <g>
          <circle cx="38" cy="52" r="15" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="3.5" />
          <path d="M 38 30 V 46 H 54 L 60 60" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="38" cy="22" r="4.5" className="fill-slate-800 dark:fill-slate-200" />
        </g>
      )}
      {kind === "family" && (
        <g>
          <circle cx="44" cy="44" r="20" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx="34" cy="44" r="7" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <circle cx="54" cy="44" r="7" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
        </g>
      )}
      {kind === "where" && (
        <g>
          <path d="M 44 62 V 30" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="6" strokeLinecap="round" />
          <path d="M 24 26 H 36 M 24 26 L 28 22 M 24 26 L 28 30" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 64 26 H 52 M 64 26 L 60 22 M 64 26 L 60 30" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {kind === "yes" && (
        <g>
          <rect x="31" y="34" width="26" height="24" rx="8" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 65 26 V 54 M 60 49 L 65 54 L 70 49 M 60 31 L 65 26 L 70 31" fill="none" className="stroke-teal-700 dark:stroke-teal-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "no" && (
        <g>
          <path d="M 26 48 L 54 36 M 26 48 L 54 58" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="4" strokeLinecap="round" />
          <path d="M 56 42 V 52 M 52 49 L 56 52 L 60 49" fill="none" className="stroke-rose-700 dark:stroke-rose-400" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {kind === "good" && (
        <g>
          <path d="M 24 58 H 64" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="5" strokeLinecap="round" />
          <path d="M 44 26 V 52 M 38 46 L 44 52 L 50 46" fill="none" className="stroke-teal-700 dark:stroke-teal-300" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="20" r="6" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
        </g>
      )}
      {kind === "calm" && (
        <g>
          <rect x="20" y="34" width="20" height="8" rx="4" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <rect x="48" y="34" width="20" height="8" rx="4" className="fill-amber-200 dark:fill-amber-700/70 stroke-slate-800 dark:stroke-slate-200" strokeWidth="2" />
          <path d="M 30 48 V 64 M 58 48 V 64 M 25 59 L 30 64 L 35 59 M 53 59 L 58 64 L 63 59" fill="none" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {kind === "wait" && (
        <g>
          <path d="M 22 52 Q 32 42 42 52" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="4" strokeLinecap="round" />
          <path d="M 46 52 Q 56 42 66 52" fill="none" className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="4" strokeLinecap="round" />
          <path d="M 32 32 V 24 M 56 32 V 24" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
