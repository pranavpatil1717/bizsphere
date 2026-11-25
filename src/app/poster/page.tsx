"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  Bot,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Megaphone,
  Printer,
  QrCode,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { BizSphereLogo } from "@/components/BizSphereLogo";

const KEY_FEATURES = [
  "AI-powered instant responses.",
  "Sales and Marketing guidance.",
  "HR and Employee Management information.",
  "Business concepts and strategies.",
  "Simple explanations and practical examples.",
  "Interactive question-answer system.",
];

const HOW_IT_WORKS = [
  "Scan the QR code.",
  "Open BizSphere AI.",
  "Ask any business-related question.",
  "Receive an AI-generated answer instantly.",
];

const DOMAINS = [
  {
    name: "Sales",
    detail: "Lead generation, negotiation & closing deals",
    icon: TrendingUp,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Marketing",
    detail: "Digital marketing, branding, SEO & research",
    icon: Megaphone,
    color: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Human Resources",
    detail: "Recruitment, training, payroll & performance",
    icon: Users,
    color: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    name: "Business Management",
    detail: "Entrepreneurship, leadership & strategy",
    icon: Briefcase,
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

export default function PosterPage() {
  const [chatbotUrl, setChatbotUrl] = useState<string>("");

  useEffect(() => {
    setChatbotUrl(`${window.location.origin}/`);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-200/80 py-6 px-4 print:bg-white print:p-0">
      {/* Screen-only Action Bar */}
      <div className="no-print mx-auto mb-5 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-300/70 bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Chatbot</span>
          </Link>
          <span className="hidden text-xs font-medium text-slate-500 sm:inline">
            A4 Portrait College Project Poster (210mm × 297mm)
          </span>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-indigo-700 hover:to-blue-700"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* A4 Portrait Poster Sheet */}
      <article className="poster-sheet mx-auto flex w-full max-w-[210mm] flex-col justify-between overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl md:min-h-[297mm]">
        {/* Top Hero Banner */}
        <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 px-8 pt-8 pb-7 text-white">
          <div
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-cyan-400/15 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                <span>College AI Project Showcase</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                <Bot className="h-3.5 w-3.5" />
                <span>Powered by Google Gemini</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <BizSphereLogo size="lg" className="ring-2 ring-white/25" />
              <div>
                <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-white sm:text-[30px]">
                  BizSphere AI – Your Smart Business Assistant
                </h1>
              </div>
            </div>

            <p className="max-w-3xl text-[14px] leading-relaxed text-slate-200">
              An AI-powered chatbot designed to help users understand Sales, Marketing,
              Human Resources and Business Management through instant answers and
              practical explanations.
            </p>
          </div>
        </header>

        {/* Poster Body */}
        <div className="flex flex-1 flex-col justify-between gap-5 px-8 py-6">
          {/* 4 Business Domains Strip */}
          <section>
            <h2 className="mb-2.5 text-xs font-bold uppercase tracking-widest text-indigo-700">
              Core Knowledge Domains
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DOMAINS.map((domain) => {
                const Icon = domain.icon;
                return (
                  <div
                    key={domain.name}
                    className={`rounded-xl border p-3 ${domain.color}`}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <h3 className="text-xs font-bold tracking-tight">
                        {domain.name}
                      </h3>
                    </div>
                    <p className="text-[11px] leading-snug opacity-90">
                      {domain.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Key Features + How It Works */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Key Features */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900">Key Features</h2>
              </div>
              <ul className="space-y-2.5">
                {KEY_FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How It Works */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900">How It Works</h2>
              </div>
              <ol className="space-y-3">
                {HOW_IT_WORKS.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 text-xs font-bold text-white shadow-xs">
                      {index + 1}
                    </span>
                    <span className="text-[13.5px] font-semibold text-slate-800">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Live QR Code Section */}
          <section className="rounded-2xl border-2 border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-white to-cyan-50/80 p-5">
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-800">
                  <QrCode className="h-3.5 w-3.5" />
                  <span>Try BizSphere AI Live</span>
                </div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                  Scan to Launch the AI Chatbot
                </h2>
                <p className="text-[13px] leading-relaxed text-slate-600">
                  Point your smartphone camera at this QR code to open{" "}
                  <strong className="text-slate-900">BizSphere AI</strong> directly in
                  your mobile browser and start asking business questions right away.
                </p>
                <div className="pt-1">
                  <span className="inline-block rounded-lg border border-indigo-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-indigo-700">
                    {chatbotUrl || "Loading live URL..."}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-center rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
                {chatbotUrl ? (
                  <QRCodeSVG
                    value={chatbotUrl}
                    size={148}
                    bgColor="#ffffff"
                    fgColor="#0f172a"
                    level="H"
                    includeMargin={false}
                  />
                ) : (
                  <div className="flex h-[148px] w-[148px] items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-500">
                    Generating QR...
                  </div>
                )}
                <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Scan Me
                </span>
              </div>
            </div>
          </section>

          {/* Student Details Footer Card */}
          <section className="rounded-2xl border border-slate-200 bg-slate-900 px-6 py-4 text-white">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-cyan-300">
                    Submitted By
                  </p>
                  <p className="text-base font-bold tracking-tight text-white">
                    Pranav Vijay Patil
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-3 sm:border-t-0 sm:pt-0">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Roll Number
                  </p>
                  <p className="text-sm font-bold text-white">36</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Division
                  </p>
                  <p className="text-sm font-bold text-white">C</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    ZPRN Number
                  </p>
                  <p className="text-sm font-bold text-cyan-300">125UAD1262</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Accent Strip */}
        <footer className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-8 py-2.5 text-[11px] font-medium text-slate-500">
          <span>BizSphere AI – Smart Business Assistant</span>
          <span>Next.js • TypeScript • Tailwind CSS • Google Gemini API</span>
        </footer>
      </article>
    </div>
  );
}
