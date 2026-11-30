
import { useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  UserRound,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm ClgWise AI Admission Assistant. Ask me anything about Maharashtra engineering admissions, MHT-CET cutoffs, CAP rounds, colleges or branches. You can chat in English or Marathi.",
};

const SUGGESTIONS = [
  "Explain the MHT-CET CAP admission process",
  "What does percentile mean in MHT-CET?",
  "Tell me about historical college cutoffs",
  "How should I choose an engineering branch?",
];

export default function AdmissionAssistant() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (text = input) => {
    const question = text.trim();

    if (!question || loading) return;

    const nextMessages = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/admission-assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages.slice(-10),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to generate an answer. Please try again."
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetConversation = () => {
    if (loading) return;

    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setError("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <section
      id="ai-guidance"
      className="relative overflow-hidden bg-[#101820] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#4D8DFF]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/20 bg-[#4D8DFF]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#7DA5FF]" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#7DA5FF]">
              AI-Powered Admission Guidance
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Your admission questions,
            <span className="block text-[#D6F36A]">
              answered intelligently.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
            Get conversational guidance about MHT-CET, Maharashtra
            engineering colleges, historical cutoffs and CAP admissions.
          </p>
        </div>

        {/* Chat container */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#172430]/95 shadow-2xl shadow-black/20">
          {/* Chat header */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4D8DFF]/15 text-[#7DA5FF]">
                <Bot size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  ClgWise AI Assistant
                </h3>
                <p className="mt-1 text-xs text-emerald-400">
                  MHT-CET Admission Support
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetConversation}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-40"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="max-h-[560px] min-h-[360px] space-y-6 overflow-y-auto p-5 sm:p-7"
          >
            {messages.map((message, index) => {
              const isAssistant = message.role === "assistant";

              return (
                <div
                  key={`${index}-${message.role}`}
                  className={`flex items-start gap-3 ${
                    isAssistant ? "" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isAssistant
                        ? "bg-[#4D8DFF]/15 text-[#7DA5FF]"
                        : "bg-[#D6F36A]/15 text-[#D6F36A]"
                    }`}
                  >
                    {isAssistant ? (
                      <Bot size={18} />
                    ) : (
                      <UserRound size={18} />
                    )}
                  </div>

                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3.5 sm:max-w-[80%] ${
                      isAssistant
                        ? "rounded-tl-sm border border-white/5 bg-[#101820] text-slate-300"
                        : "rounded-tr-sm bg-[#4D8DFF] text-white"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words text-sm leading-7">
                      {message.content}
                    </p>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4D8DFF]/15 text-[#7DA5FF]">
                  <Bot size={18} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-[#101820] px-4 py-4 text-sm text-slate-400">
                  <LoaderCircle size={16} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && (
            <div className="border-t border-white/10 px-5 py-5 sm:px-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-xl border border-white/10 bg-[#101820] px-3 py-2 text-left text-xs text-slate-300 transition hover:border-[#4D8DFF]/50 hover:text-white disabled:opacity-40"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mx-5 mb-4 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-300 sm:mx-7"
            >
              {error}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-white/10 p-4 sm:p-6">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#101820] p-2 focus-within:border-[#4D8DFF]/60"
            >
              <textarea
                rows={2}
                maxLength={3000}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder="Ask your admission-related question..."
                className="max-h-32 min-h-[48px] flex-1 resize-none bg-transparent px-3 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-600 disabled:opacity-50"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4D8DFF] text-white transition hover:bg-[#3678E8] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </form>

            <p className="mt-3 text-center text-[11px] leading-5 text-slate-500">
              Press Enter to send · Shift + Enter for a new line
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-5 text-center text-xs leading-6 text-slate-500">
          AI responses use available ClgWise data and may not cover every
          admission rule. Historical 2026–27 CAP Round I cutoffs do not
          guarantee future eligibility or admission.
        </p>
      </div>
    </section>
  );
}
