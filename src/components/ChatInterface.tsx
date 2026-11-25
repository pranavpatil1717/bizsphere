"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Megaphone,
  RotateCcw,
  Send,
  Sparkles,
  TrendingUp,
  Users,
  AlertCircle,
} from "lucide-react";
import { BizSphereLogo } from "./BizSphereLogo";
import { MarkdownMessage } from "./MarkdownMessage";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const WELCOME_TEXT =
  "Hello! I'm BizSphere AI. Ask me anything about Sales, Marketing, HR or Business Management.";

const SUGGESTED_QUESTIONS = [
  {
    category: "Sales",
    icon: TrendingUp,
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconClass: "text-emerald-600",
    question: "How can I handle customer price objections and close more sales?",
  },
  {
    category: "Marketing",
    icon: Megaphone,
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    iconClass: "text-blue-600",
    question: "Explain SEO and social media marketing for a small startup with examples.",
  },
  {
    category: "HR",
    icon: Users,
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    iconClass: "text-violet-600",
    question: "What are the key steps in recruitment and employee performance management?",
  },
  {
    category: "Business",
    icon: Briefcase,
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    iconClass: "text-amber-600",
    question: "How do I build a strong business strategy and improve leadership skills?",
  },
];

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-message",
    role: "assistant",
    content: WELCOME_TEXT,
    timestamp: "Now",
  };
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [interactionId, setInteractionId] = useState<string | undefined>(undefined);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isLoading) return;

    setError(null);
    if (!textToSend) {
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: formatTime(),
    };

    const historyForApi = messages
      .filter((m) => m.id !== "welcome-message")
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          previousInteractionId: interactionId,
          history: historyForApi,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to get a response right now.");
      }

      if (data.interactionId) {
        setInteractionId(data.interactionId);
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: formatTime(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong while contacting BizSphere AI.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([createWelcomeMessage()]);
    setInteractionId(undefined);
    setError(null);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <div className="flex h-[100dvh] flex-col bg-gradient-to-b from-slate-50 via-white to-indigo-50/40">
      {/* Top Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <BizSphereLogo size="md" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                  BizSphere AI
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>
              <p className="truncate text-xs text-slate-500">
                Your Smart Business Assistant • Sales, Marketing, HR &amp; Management
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/poster"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700 sm:text-sm"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Project Poster</span>
              <span className="sm:hidden">Poster</span>
            </Link>

            <button
              type="button"
              onClick={handleClearChat}
              disabled={isLoading}
              title="Clear chat history"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Clear Chat</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Chat Feed */}
      <main className="flex-1 overflow-y-auto px-3 py-5 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col gap-5">
          {/* Domain Pill Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "Sales", color: "bg-emerald-50 text-emerald-700 border-emerald-200/70" },
              { label: "Marketing", color: "bg-blue-50 text-blue-700 border-blue-200/70" },
              { label: "Human Resources", color: "bg-violet-50 text-violet-700 border-violet-200/70" },
              { label: "Business Management", color: "bg-amber-50 text-amber-700 border-amber-200/70" },
            ].map((topic) => (
              <span
                key={topic.label}
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${topic.color}`}
              >
                {topic.label}
              </span>
            ))}
          </div>

          {/* Messages */}
          {messages.map((message) => {
            const isUser = message.role === "user";
            return (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  isUser ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {isUser ? (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white shadow-xs">
                    You
                  </div>
                ) : (
                  <BizSphereLogo size="sm" className="mt-0.5" />
                )}

                <div
                  className={`flex max-w-[88%] flex-col gap-1 sm:max-w-[78%] ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 shadow-xs ${
                      isUser
                        ? "rounded-tr-sm bg-gradient-to-br from-indigo-600 to-blue-600 text-white"
                        : "rounded-tl-sm border border-slate-200/80 bg-white text-slate-800"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed">
                        {message.content}
                      </p>
                    ) : (
                      <MarkdownMessage content={message.content} />
                    )}
                  </div>
                  <span className="px-1 text-[11px] font-medium text-slate-400">
                    {isUser ? "You" : "BizSphere AI"} • {message.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Suggested Questions Grid (shown before first user prompt) */}
          {showSuggestions && (
            <section className="mt-1 space-y-3">
              <div className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                <span>Try asking about</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SUGGESTED_QUESTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.category}
                      type="button"
                      onClick={() => sendMessage(item.question)}
                      className="group flex flex-col items-start gap-2 rounded-2xl border border-slate-200/90 bg-white p-4 text-left shadow-xs transition duration-150 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-500/10"
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${item.badgeClass}`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${item.iconClass}`} />
                        {item.category}
                      </span>
                      <span className="text-sm font-medium leading-snug text-slate-700 group-hover:text-slate-950">
                        {item.question}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <BizSphereLogo size="sm" className="mt-0.5" />
              <div className="rounded-2xl rounded-tl-sm border border-slate-200/80 bg-white px-4 py-3.5 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-500" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    BizSphere AI is thinking...
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Error Notice */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div className="flex-1">
                <p className="font-semibold">Unable to complete request</p>
                <p className="mt-0.5 text-xs text-rose-700">{error}</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Composer */}
      <footer className="border-t border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-3 py-3 sm:px-6 sm:py-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-2 rounded-2xl border border-slate-300/90 bg-white p-2 shadow-sm transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/15"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about Sales, Marketing, HR, or Business Management..."
              aria-label="Chat message input"
              className="max-h-36 flex-1 resize-none bg-transparent px-2.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-[15px]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:from-indigo-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-slate-400">
            Powered by Google Gemini AI • Press Enter to send, Shift+Enter for a new line
          </p>
        </div>
      </footer>
    </div>
  );
}
