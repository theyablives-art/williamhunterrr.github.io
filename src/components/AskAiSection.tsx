import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Bot, Send, ShieldAlert } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import { WavingRobot } from './WavingRobot';

interface AskAiSectionProps {
  t: TranslationContent;
  language: Language;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export const AskAiSection: React.FC<AskAiSectionProps> = ({ t, language }) => {
  const [rulesAccepted, setRulesAccepted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const { askAi } = t;
  const isRtl = t.dir === 'rtl';

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isLoading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          uiLanguage: language,
        }),
      });

      const rawText = await response.text();
      let payload: { answer?: string; error?: string } = {};
      if (rawText) {
        try {
          payload = JSON.parse(rawText) as { answer?: string; error?: string };
        } catch {
          payload = { error: rawText.slice(0, 180) };
        }
      }

      if (!response.ok || !payload.answer) {
        throw new Error(
          payload.error ||
            (language === 'ar'
              ? 'تعذر الحصول على إجابة في الوقت الحالي.'
              : 'Unable to retrieve a response right now.')
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: payload.answer!,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : language === 'ar'
            ? 'حدث خطأ أثناء الاتصال بمساعد الذكاء الاصطناعي.'
            : 'An error occurred while contacting the AI assistant.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <section
      id="ask-ai"
      aria-labelledby="ask-ai-heading"
      className="relative z-10 w-full py-12 sm:py-16 border-t border-[#C5A45A]/20 bg-[#020611]"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        {/* Section Title Header */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-8 bg-[#C5A45A]/70" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C5A45A]">
              {askAi.subtitle}
            </span>
            <span className="h-[1px] w-8 bg-[#C5A45A]/70" aria-hidden="true" />
          </div>
          <h2
            id="ask-ai-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[0.12em] text-[#F1F3F7]"
          >
            {askAi.title}
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!rulesAccepted ? (
            /* STAGE 1: RULES GATE BEFORE AI CHAT */
            <motion.div
              key="ask-ai-rules"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-3xl bg-[#040B18] border border-[#C5A45A]/35 p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            >
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#C5A45A]/25">
                <ShieldAlert className="w-5 h-5 text-[#C5A45A] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F1F3F7]">
                  {askAi.rulesHeading}
                </h3>
              </div>

              <ol className="space-y-3.5 mb-8">
                {askAi.rules.map((rule, index) => (
                  <li
                    key={rule.label}
                    className="bg-[#081224] border border-[#102446] p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"
                  >
                    <span className="text-xs font-bold tracking-[0.16em] text-[#C5A45A] shrink-0 tabular-nums">
                      0{index + 1} · {rule.label}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#F1F3F7]">
                      {rule.text}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setRulesAccepted(true)}
                  className="inline-flex items-center justify-center gap-3 min-h-[46px] px-8 py-3 border border-[#C5A45A] bg-[#020611] text-[#F1F3F7] hover:bg-[#C5A45A] hover:text-[#020611] text-xs sm:text-[13px] font-semibold tracking-[0.2em] transition-colors duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A]"
                >
                  <span>{askAi.continueButton}</span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          ) : (
            /* STAGE 2: WAVING ROBOT & BILINGUAL AI Q&A */
            <motion.div
              key="ask-ai-chat"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-4xl bg-[#040B18] border border-[#C5A45A]/35 shadow-[0_24px_75px_rgba(0,0,0,0.75)]"
            >
              {/* Waving Robot & Greeting Banner */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 px-5 sm:px-8 py-6 border-b border-[#C5A45A]/25 bg-[#020611]/80">
                <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-start">
                  <WavingRobot className="shrink-0" />
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] text-[#F1F3F7]">
                      {askAi.robotGreeting}
                    </p>
                    <p className="text-xs sm:text-sm text-[#A8B2C3] mt-1.5">
                      {askAi.robotSubtext}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setRulesAccepted(false)}
                  className="shrink-0 min-h-[34px] px-3 border border-[#C5A45A]/40 bg-[#040B18] text-[11px] font-semibold tracking-[0.14em] text-[#C5A45A] hover:border-[#C5A45A] hover:text-[#F1F3F7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {askAi.viewRules}
                </button>
              </div>

              {/* Conversation Transcript */}
              <div className="p-5 sm:p-7 space-y-5">
                {messages.length === 0 && (
                  <div className="space-y-3">
                    <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                      {askAi.suggestionsLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {askAi.suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => void sendQuestion(suggestion)}
                          className="text-start text-xs sm:text-[13px] px-3.5 py-2 bg-[#081224] border border-[#102446] hover:border-[#C5A45A]/60 text-[#F1F3F7] transition-colors cursor-pointer"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.length > 0 && (
                  <div
                    ref={scrollContainerRef}
                    className="max-h-[340px] overflow-y-auto iaa-scrollbar space-y-3.5 pe-1"
                  >
                    {messages.map((msg) => {
                      const isAssistant = msg.role === 'assistant';
                      const looksArabic = /[\u0600-\u06FF]/.test(msg.text);
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
                        >
                          <div
                            dir={looksArabic ? 'rtl' : 'ltr'}
                            className={`max-w-[88%] sm:max-w-[78%] p-4 text-sm leading-[1.65] border ${
                              isAssistant
                                ? 'bg-[#081224] border-[#C5A45A]/30 text-[#F1F3F7]'
                                : 'bg-[#102446] border-[#C5A45A]/45 text-[#F1F3F7]'
                            }`}
                          >
                            {isAssistant && (
                              <div className="flex items-center gap-2 mb-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#C5A45A]">
                                <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>IAA AI</span>
                              </div>
                            )}
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                          </div>
                        </div>
                      );
                    })}

                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-[#081224] border border-[#C5A45A]/25 px-4 py-3 text-xs sm:text-sm text-[#A8B2C3] flex items-center gap-2.5">
                          <Bot className="w-4 h-4 text-[#C5A45A]" aria-hidden="true" />
                          <span>{askAi.thinkingLabel}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#1B0C14] border border-[#C5A45A]/50 text-xs sm:text-sm text-[#F1F3F7]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Bilingual Question Form */}
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={askAi.inputPlaceholder}
                    aria-label={askAi.inputPlaceholder}
                    disabled={isLoading}
                    className="flex-1 min-h-[46px] px-4 bg-[#020611] border border-[#102446] focus:border-[#C5A45A] focus:outline-none text-sm text-[#F1F3F7] placeholder:text-[#A8B2C3]/65 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 border border-[#C5A45A] bg-[#081224] text-[#F1F3F7] hover:bg-[#C5A45A] hover:text-[#020611] disabled:opacity-45 disabled:pointer-events-none text-xs font-semibold tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                    <span>{askAi.sendButton}</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
