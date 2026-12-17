import { useEffect, useRef, useState } from "react";
import { Hand, MessageCircle, Search, Send, X } from "lucide-react";
import { ChatMessage, HandSignCategory, HelpCenter, Language } from "../types";
import { UI_COPY, t } from "../data/translations";
import { HAND_SIGN_DICTIONARY } from "../data/signDictionary";
import { HandSignIllustration } from "./HandSignIllustration";

interface HelpMenuModalProps {
  isOpen: boolean;
  activeTab: "chat" | "signs";
  onChangeTab: (tab: "chat" | "signs") => void;
  onClose: () => void;
  language: Language;
  disableColors: boolean;
  selectedCenter: HelpCenter;
  queuedPrompt: string | null;
  onClearQueuedPrompt: () => void;
}

const SIGN_CATEGORIES: HandSignCategory[] = [
  "all",
  "greetings",
  "help",
  "health",
  "daily",
];

export function HelpMenuModal({
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
  language,
  disableColors,
  selectedCenter,
  queuedPrompt,
  onClearQueuedPrompt,
}: HelpMenuModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: t(UI_COPY.menuDrawer.chatWelcome, language),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [signSearch, setSignSearch] = useState("");
  const [signCategory, setSignCategory] = useState<HandSignCategory>("all");

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Sync welcome message when user switches language before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [{ id: "welcome", role: "assistant", text: t(UI_COPY.menuDrawer.chatWelcome, language) }];
      }
      return prev;
    });
  }, [language]);

  // Escape key to close modal for WCAG 2.2 keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    setChatError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setChatInput("");
    setIsSending(true);

    try {
      const centerSummary = `${t(selectedCenter.name, language)} (${t(
        selectedCenter.aimagOrDistrict,
        language
      )}) - ${t(selectedCenter.address, language)} - Phone: ${selectedCenter.phone}`;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          language,
          history: nextMessages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
          selectedCenterSummary: centerSummary,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach assistant.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error ? err.message : "Failed to connect to AI assistant.";
      setChatError(errMsg);
    } finally {
      setIsSending(false);
    }
  };

  // Auto-send queued center prompt when triggered from Map Pinpoint card
  useEffect(() => {
    if (isOpen && activeTab === "chat" && queuedPrompt) {
      const prompt = queuedPrompt;
      onClearQueuedPrompt();
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, activeTab, queuedPrompt]);

  if (!isOpen) return null;

  const filteredSigns = HAND_SIGN_DICTIONARY.filter((sign) => {
    const matchesCat = signCategory === "all" || sign.category === signCategory;
    if (!matchesCat) return false;
    const q = signSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      sign.word.mn.toLowerCase().includes(q) ||
      sign.word.en.toLowerCase().includes(q) ||
      sign.handShape.mn.toLowerCase().includes(q) ||
      sign.handShape.en.toLowerCase().includes(q) ||
      sign.movementStep.mn.toLowerCase().includes(q) ||
      sign.movementStep.en.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-menu-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 dark:border-slate-700">
          <h2
            id="help-menu-title"
            className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100"
          >
            {t(UI_COPY.menuDrawer.title, language)}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t(UI_COPY.menuDrawer.close, language)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_COPY.menuDrawer.close, language)}</span>
          </button>
        </div>

        {/* Two Main Menu Tabs: AI Live Chatbot & Hand Sign Dictionary */}
        <div
          role="tablist"
          aria-label={t(UI_COPY.menuDrawer.title, language)}
          className={`grid grid-cols-2 gap-2 p-3 border-b ${
            disableColors
              ? "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
              : "bg-sky-50/70 dark:bg-slate-950 border-sky-200 dark:border-slate-800"
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "chat"}
            onClick={() => onChangeTab("chat")}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
              activeTab === "chat"
                ? disableColors
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-indigo-600 text-white shadow-xs"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.menuDrawer.tabChat, language)}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "signs"}
            onClick={() => onChangeTab("signs")}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
              activeTab === "signs"
                ? disableColors
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-emerald-600 text-white shadow-xs"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"
            }`}
          >
            <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.menuDrawer.tabSigns, language)}</span>
          </button>
        </div>

        {/* TAB 1: LIVE AI CHATBOT */}
        {activeTab === "chat" ? (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm sm:text-base leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? disableColors
                        ? "self-end bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "self-end bg-indigo-600 text-white"
                      : disableColors
                      ? "self-start bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700"
                      : "self-start bg-sky-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-sky-200 dark:border-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {isSending && (
                <div
                  aria-live="polite"
                  className="self-start rounded-2xl px-4 py-3 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {t(UI_COPY.menuDrawer.chatThinking, language)}
                </div>
              )}

              {chatError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/60 p-3.5 text-sm text-rose-900 dark:text-rose-200"
                >
                  {chatError}
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Helpful Questions */}
            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-wrap gap-1.5">
              {UI_COPY.menuDrawer.chatSuggestions[language].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className={`text-left text-xs font-medium px-3 py-2 min-h-[38px] rounded-xl border transition-colors ${
                    disableColors
                      ? "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100"
                      : "border-amber-300 dark:border-slate-700 bg-amber-50/90 dark:bg-slate-800 text-slate-900 dark:text-slate-200 hover:bg-amber-100 dark:hover:bg-slate-700"
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(chatInput);
              }}
              className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2"
            >
              <label htmlFor="ai-chat-input" className="sr-only">
                {t(UI_COPY.menuDrawer.chatInputPlaceholder, language)}
              </label>
              <input
                id="ai-chat-input"
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t(UI_COPY.menuDrawer.chatInputPlaceholder, language)}
                className="flex-1 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm sm:text-base"
              />
              <button
                type="submit"
                disabled={isSending || !chatInput.trim()}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2 text-sm font-semibold rounded-xl disabled:opacity-45 text-white whitespace-nowrap shrink-0 ${
                  disableColors
                    ? "bg-slate-900 dark:bg-white dark:text-slate-900"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.menuDrawer.chatSend, language)}</span>
              </button>
            </form>
          </div>
        ) : (
          /* TAB 2: HAND SIGN DICTIONARY */
          <div className="flex-1 flex flex-col min-h-0">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t(UI_COPY.menuDrawer.signTitle, language)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {t(UI_COPY.menuDrawer.signSubtitle, language)}
                </p>
              </div>

              <div className="relative">
                <label htmlFor="sign-search-input" className="sr-only">
                  {t(UI_COPY.menuDrawer.signSearchPlaceholder, language)}
                </label>
                <Search
                  className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="sign-search-input"
                  type="search"
                  value={signSearch}
                  onChange={(e) => setSignSearch(e.target.value)}
                  placeholder={t(UI_COPY.menuDrawer.signSearchPlaceholder, language)}
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SIGN_CATEGORIES.map((cat) => {
                  const active = signCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSignCategory(cat)}
                      className={`min-h-[38px] px-3 py-1 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                        active
                          ? disableColors
                            ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900"
                            : "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {t(UI_COPY.menuDrawer.signCategories[cat], language)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3">
              {filteredSigns.map((sign) => (
                <article
                  key={sign.id}
                  className={`rounded-2xl border p-4 flex items-start gap-4 ${
                    disableColors
                      ? "border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70"
                      : "border-emerald-200 dark:border-slate-700 bg-gradient-to-r from-emerald-50/60 to-sky-50/50 dark:from-slate-800/80 dark:to-slate-800/80"
                  }`}
                >
                  <HandSignIllustration kind={sign.illustration} />
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-bold ${
                        disableColors
                          ? "text-slate-500 dark:text-slate-400"
                          : "text-emerald-800 dark:text-emerald-300"
                      }`}
                    >
                      {t(UI_COPY.menuDrawer.signCategories[sign.category], language)}
                      <span aria-hidden="true"> · </span>
                      <span>{language === "mn" ? sign.word.en : sign.word.mn}</span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {t(sign.word, language)}
                    </h4>
                    <p className="text-sm text-slate-700 dark:text-slate-200 mt-1.5">
                      <span className="font-semibold">
                        {t(UI_COPY.menuDrawer.handShapeLabel, language)}{" "}
                      </span>
                      {t(sign.handShape, language)}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 mt-1">
                      <span className="font-semibold">
                        {t(UI_COPY.menuDrawer.movementLabel, language)}{" "}
                      </span>
                      {t(sign.movementStep, language)}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 italic">
                      {t(sign.usageTip, language)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
