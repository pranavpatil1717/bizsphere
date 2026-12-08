"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Hash,
  Layers,
  Link2,
  Printer,
  ScanLine,
  Server,
  User,
} from "lucide-react";

function ZealCrestLogo() {
  return (
    <svg
      width="82"
      height="82"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[78px] w-[78px] shrink-0"
      aria-label="Zeal Education Society Emblem"
    >
      <circle cx="50" cy="50" r="46" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="35" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
      <path id="topArc" d="M 16 50 A 34 34 0 0 1 84 50" fill="none" />
      <text fill="#1E3A8A" fontSize="6.5" fontWeight="800" letterSpacing="1.1">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          ZEAL EDUCATION SOCIETY
        </textPath>
      </text>
      <text
        x="50"
        y="46"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="16"
        fontWeight="900"
        fontFamily="serif"
      >
        ZES
      </text>
      <path d="M33 54H67" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
      <text
        x="50"
        y="65"
        textAnchor="middle"
        fill="#1D4ED8"
        fontSize="7.5"
        fontWeight="800"
      >
        PUNE
      </text>
      <rect x="22" y="81" width="56" height="14" rx="7" fill="#1E3A8A" />
      <text
        x="50"
        y="90.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.2"
        fontWeight="800"
        letterSpacing="0.5"
      >
        ESTD-1996
      </text>
    </svg>
  );
}

function ThirtyYearsBadge() {
  return (
    <svg
      width="78"
      height="88"
      viewBox="0 0 90 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[82px] w-[72px] shrink-0"
      aria-label="30 Years of Excellence"
    >
      {/* Red ribbon tails */}
      <path d="M27 66L20 98L34 89L42 98L45 70" fill="#DC2626" />
      <path d="M63 66L70 98L56 89L48 98L45 70" fill="#B91C1C" />
      {/* Scalloped gold medal */}
      <circle cx="45" cy="42" r="34" fill="#D97706" />
      <circle cx="45" cy="42" r="30" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
      <circle cx="45" cy="42" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
      <text
        x="45"
        y="44"
        textAnchor="middle"
        fill="#92400E"
        fontSize="24"
        fontWeight="900"
        fontFamily="serif"
      >
        30
      </text>
      <text
        x="45"
        y="56"
        textAnchor="middle"
        fill="#92400E"
        fontSize="8.5"
        fontWeight="800"
        letterSpacing="1"
      >
        YEARS
      </text>
    </svg>
  );
}

function GeminiSparkle({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gemGrad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
      </defs>
      <path
        d="M16 2C16.8 10.2 21.8 15.2 30 16C21.8 16.8 16.8 21.8 16 30C15.2 21.8 10.2 16.8 2 16C10.2 15.2 15.2 10.2 16 2Z"
        fill="url(#gemGrad)"
      />
    </svg>
  );
}

function BizSphereHeroBadge() {
  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 shadow-lg shadow-cyan-500/20">
      <svg
        width="68"
        height="68"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroSphere" x1="8" y1="8" x2="56" y2="56">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="22" stroke="url(#heroSphere)" strokeWidth="3.2" />
        <ellipse cx="32" cy="32" rx="11" ry="22" stroke="url(#heroSphere)" strokeWidth="2.4" strokeOpacity="0.8" />
        <path d="M11 32H53" stroke="url(#heroSphere)" strokeWidth="2.4" strokeOpacity="0.8" />
        <path
          d="M19 39L28.5 29.5L35 35.5L46 23"
          stroke="#FDE047"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="23" r="3.6" fill="#FDE047" />
        <circle cx="13" cy="14" r="2" fill="#7DD3FC" />
        <circle cx="51" cy="49" r="1.8" fill="#C4B5FD" />
      </svg>
    </div>
  );
}

export default function PosterPage() {
  const [chatbotUrl, setChatbotUrl] = useState<string>("");

  useEffect(() => {
    setChatbotUrl(`${window.location.origin}/`);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-200/90 py-6 px-3 print:bg-white print:p-0">
      {/* Screen-only Action Bar */}
      <div className="no-print mx-auto mb-5 flex max-w-[297mm] flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Chatbot</span>
          </Link>
          <span className="text-xs font-medium text-slate-600">
            <strong>A3 Portrait Poster (297mm × 420mm)</strong> • Tip: In print dialog select{" "}
            <strong>Paper Size: A3</strong>, <strong>Margins: None</strong>,{" "}
            <strong>Background graphics: On</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-indigo-700 hover:to-blue-700"
        >
          <Printer className="h-4 w-4" />
          <span>Print A3 / Save as PDF</span>
        </button>
      </div>

      {/* A3 Portrait Poster Sheet (297mm x 420mm) */}
      <article className="poster-sheet mx-auto flex w-full max-w-[297mm] flex-col overflow-hidden rounded-xl border border-slate-400 bg-[#08193d] shadow-2xl md:min-h-[420mm]">
        {/* 1. TOP INSTITUTIONAL WHITE HEADER */}
        <header className="bg-white px-7 pt-4 pb-3 text-slate-900">
          <div className="flex items-center justify-between gap-4">
            <ZealCrestLogo />

            <div className="text-center">
              <div className="font-serif text-[44px] font-black leading-none tracking-tight text-[#0f2557]">
                ZEAL
              </div>
              <div className="mt-0.5 font-serif text-[20px] font-extrabold tracking-[0.14em] text-[#0f2557]">
                EDUCATION SOCIETY
              </div>
              <div className="mt-1 text-[11px] font-bold tracking-[0.22em] text-slate-600">
                NARHE &nbsp;|&nbsp; PUNE &nbsp;|&nbsp; INDIA
              </div>
              <div className="text-[11px] font-semibold text-blue-700">
                www.zealeducation.com
              </div>
            </div>

            <ThirtyYearsBadge />
          </div>
        </header>

        {/* Accreditation Ribbon */}
        <div className="border-y border-blue-200 bg-[#dbeafe] px-6 py-1.5 text-center text-[12px] font-extrabold tracking-[0.12em] text-[#0f2557]">
          AUTONOMOUS INSTITUTE &nbsp;|&nbsp; NAAC A+ &nbsp;|&nbsp; NBA ACCREDITED &nbsp;|&nbsp; PUNE &nbsp;|&nbsp; INDIA
        </div>

        {/* 2. HERO PROJECT BANNER */}
        <section className="relative bg-gradient-to-r from-[#061434] via-[#0b2152] to-[#061434] px-7 py-5 text-white">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row print:flex-row">
            <div className="flex items-center gap-5">
              <BizSphereHeroBadge />

              <div>
                <h1 className="text-[46px] font-black leading-none tracking-tight sm:text-[54px]">
                  <span className="text-white">BizSphere </span>
                  <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                    AI
                  </span>
                </h1>
                <p className="mt-1.5 text-[18px] font-extrabold tracking-[0.09em] text-white uppercase">
                  YOUR SMART BUSINESS ASSISTANT
                </p>
                <div className="mt-2.5 inline-flex rounded-full bg-white px-5 py-1 text-[13px] font-black tracking-[0.16em] text-[#0b1f4c] shadow-sm">
                  SALES &nbsp;•&nbsp; MARKETING &nbsp;•&nbsp; HR &nbsp;•&nbsp; BUSINESS
                </div>
              </div>
            </div>

            {/* Right Speech Bubble & Powered By */}
            <div className="flex w-full flex-col items-end md:w-[270px]">
              <div className="relative rounded-2xl border border-cyan-400/50 bg-[#0d2459] px-4 py-3 text-[12.5px] leading-snug text-slate-100 shadow-md">
                An AI-powered chatbot designed to help users understand Sales, Marketing, HR and Business Management through instant answers and practical explanations.
              </div>
              <div className="mt-2.5 text-right">
                <p className="text-[11px] font-bold text-slate-300">Powered by</p>
                <p className="text-[13.5px] font-extrabold text-amber-300">
                  Gemini AI &nbsp;+&nbsp; Next.js &nbsp;+&nbsp; Web
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MAIN NUMBERED SECTIONS (01 - 08) */}
        <div className="flex flex-1 flex-col justify-between gap-3.5 bg-[#08193d] px-6 pb-4">
          {/* ROW 1: 01 WHAT IS THIS PROJECT ? | 02 TECH STACK */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 print:grid-cols-2">
            {/* 01 WHAT IS THIS PROJECT ? */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
              <div className="flex items-center gap-2.5 border-b border-pink-200 bg-pink-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  01
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  WHAT IS THIS PROJECT ?
                </h2>
              </div>
              <ul className="flex-1 space-y-2 px-5 py-3.5 text-[13px] font-semibold leading-snug text-slate-800">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>
                    An AI-powered smart business chatbot that answers questions on{" "}
                    <strong>Sales, Marketing, Human Resources &amp; Business Management</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>
                    User-friendly, mobile-responsive interface built with{" "}
                    <strong>Next.js, TypeScript and Tailwind CSS</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>
                    Secure backend API route (<code>/api/chat</code>) communicates with{" "}
                    <strong>Google Gemini AI</strong> using <code>GEMINI_API_KEY</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>
                    Explains concepts in simple language with practical real-world examples and step-by-step guidance.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>
                    Automatic fallback model chain ensures the chatbot always works, even if the primary model faces high demand.
                  </span>
                </li>
              </ul>
            </section>

            {/* 02 TECH STACK */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
              <div className="flex items-center gap-2.5 border-b border-sky-200 bg-sky-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  02
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  TECH STACK
                </h2>
              </div>

              <div className="grid flex-1 grid-cols-3 gap-2.5 p-3">
                {/* Frontend */}
                <div className="flex flex-col rounded-xl border-2 border-emerald-200 bg-emerald-50/40 p-2.5">
                  <div className="text-center">
                    <h3 className="text-[13px] font-black text-emerald-700">Frontend</h3>
                    <p className="text-[11px] font-bold text-slate-700">
                      Next.js • React • TW
                    </p>
                  </div>
                  <div className="my-2 flex items-center justify-center gap-1.5">
                    <span className="rounded bg-slate-900 px-1.5 py-1 text-[10px] font-black text-white">
                      NEXT
                    </span>
                    <span className="rounded bg-blue-600 px-1.5 py-1 text-[10px] font-black text-white">
                      TS
                    </span>
                    <span className="rounded bg-cyan-500 px-1.5 py-1 text-[10px] font-black text-white">
                      TW
                    </span>
                  </div>
                  <ul className="space-y-1 text-[11px] font-semibold text-slate-700">
                    <li>• Mobile &amp; Desktop UI</li>
                    <li>• Topic Prompt Cards</li>
                    <li>• Session Chat History</li>
                    <li>• Printable A3 Poster</li>
                  </ul>
                </div>

                {/* Backend */}
                <div className="flex flex-col rounded-xl border-2 border-amber-200 bg-amber-50/40 p-2.5">
                  <div className="text-center">
                    <h3 className="text-[13px] font-black text-amber-700">Backend</h3>
                    <p className="text-[11px] font-bold text-slate-700">Next.js API Route</p>
                  </div>
                  <div className="my-2 flex items-center justify-center">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-700 text-white shadow-xs">
                      <Server className="h-4 w-4" />
                    </div>
                  </div>
                  <ul className="space-y-1 text-[11px] font-semibold text-slate-700">
                    <li>• Secure API Key Env</li>
                    <li>• Calls @google/genai</li>
                    <li>• Fallback Handling</li>
                    <li>• Multi-Turn Context</li>
                  </ul>
                </div>

                {/* AI Models */}
                <div className="flex flex-col rounded-xl border-2 border-purple-200 bg-purple-50/40 p-2.5">
                  <div className="text-center">
                    <h3 className="text-[13px] font-black text-purple-700">AI Models</h3>
                    <p className="text-[11px] font-bold text-slate-700">Gemini API</p>
                  </div>
                  <div className="my-2 flex items-center justify-center gap-1">
                    <GeminiSparkle className="h-6 w-6" />
                    <span className="text-[13px] font-extrabold text-slate-800">Gemini</span>
                  </div>
                  <ul className="space-y-1 text-[11px] font-semibold text-slate-700">
                    <li>• Gemini 4 Hydrogen (Primary model)</li>
                    <li>• Gemini 3.5 Flash Lite (Fallback model)</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* ROW 2: 03 HOW IT WORKS ? | 04 AI MODELS & ROLES */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 print:grid-cols-2">
            {/* 03 HOW IT WORKS ? */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
              <div className="flex items-center gap-2.5 border-b border-sky-200 bg-sky-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  03
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  HOW IT WORKS ?
                </h2>
              </div>

              <div className="flex flex-1 items-center justify-between gap-2 px-4 py-4">
                {/* Step box 1: User */}
                <div className="flex w-[27%] flex-col items-center text-center">
                  <div className="w-full rounded-xl border-2 border-rose-300 bg-rose-50 px-2 py-2.5 shadow-xs">
                    <User className="mx-auto mb-1 h-5 w-5 text-rose-600" />
                    <p className="text-[12px] font-black text-slate-900">User</p>
                    <p className="text-[10.5px] font-semibold text-slate-600">
                      (Browser UI)
                    </p>
                  </div>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-slate-600">
                    Asks a business question or picks a topic
                  </p>
                </div>

                <ArrowRight className="h-5 w-5 shrink-0 text-slate-700" />

                {/* Step box 2: Backend */}
                <div className="flex w-[29%] flex-col items-center text-center">
                  <div className="w-full rounded-xl border-2 border-blue-300 bg-blue-50 px-2 py-2.5 shadow-xs">
                    <Server className="mx-auto mb-1 h-5 w-5 text-blue-700" />
                    <p className="text-[12px] font-black text-slate-900">Next.js API</p>
                    <p className="text-[10.5px] font-semibold text-slate-600">
                      (/api/chat)
                    </p>
                  </div>
                  <p className="mt-1.5 text-[10.5px] font-semibold leading-tight text-slate-600">
                    Processes request &amp; calls Gemini API
                  </p>
                </div>

                {/* Branch arrows to Primary and Fallback */}
                <div className="flex w-[36%] flex-col gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-700" />
                    <div className="flex flex-1 items-center gap-2 rounded-xl border-2 border-emerald-300 bg-emerald-50 px-2.5 py-2 shadow-xs">
                      <GeminiSparkle className="h-5 w-5 shrink-0" />
                      <div className="leading-tight">
                        <p className="text-[11.5px] font-black text-slate-900">
                          Gemini 4 Hydrogen
                        </p>
                        <p className="text-[10px] font-bold text-emerald-700">
                          (Primary Model)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="shrink-0 text-[9.5px] font-extrabold text-rose-600">
                      If 503 →
                    </span>
                    <div className="flex flex-1 items-center gap-2 rounded-xl border-2 border-dashed border-purple-400 bg-purple-50 px-2.5 py-2 shadow-xs">
                      <GeminiSparkle className="h-5 w-5 shrink-0" />
                      <div className="leading-tight">
                        <p className="text-[11.5px] font-black text-slate-900">
                          Gemini 3.5 Flash Lite
                        </p>
                        <p className="text-[10px] font-bold text-purple-700">
                          (Fallback Model)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 04 AI MODELS & ROLES */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
              <div className="flex items-center gap-2.5 border-b border-sky-200 bg-sky-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  04
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  AI MODELS &amp; ROLES
                </h2>
              </div>

              <div className="p-3.5">
                <div className="overflow-hidden rounded-xl border border-slate-300">
                  <table className="w-full border-collapse text-left text-[12px]">
                    <thead>
                      <tr className="bg-emerald-100/90 text-slate-900">
                        <th className="border-b border-r border-slate-300 px-3 py-2 font-black">
                          Component
                        </th>
                        <th className="border-b border-r border-slate-300 px-3 py-2 font-black">
                          Role
                        </th>
                        <th className="border-b border-slate-300 px-3 py-2 font-black">
                          Used When
                        </th>
                      </tr>
                    </thead>
                    <tbody className="font-semibold text-slate-700">
                      <tr className="bg-white">
                        <td className="border-b border-r border-slate-200 px-3 py-2 font-bold text-slate-900">
                          Gemini 4 Hydrogen
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2">
                          Primary AI model
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2">
                          Every request first
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <td className="border-b border-r border-slate-200 px-3 py-2 font-bold text-slate-900">
                          Gemini 3.5 Flash Lite
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2">
                          Fallback AI model
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2">
                          When primary fails / 503
                        </td>
                      </tr>
                      <tr className="bg-white">
                        <td className="border-b border-r border-slate-200 px-3 py-2 font-bold text-slate-900">
                          Next.js API Backend
                        </td>
                        <td className="border-b border-r border-slate-200 px-3 py-2">
                          Request router &amp; handler
                        </td>
                        <td className="border-b border-slate-200 px-3 py-2">
                          Secures key &amp; picks model
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <td className="border-r border-slate-200 px-3 py-2 font-bold text-slate-900">
                          React / Tailwind UI
                        </td>
                        <td className="border-r border-slate-200 px-3 py-2">
                          User chat interface
                        </td>
                        <td className="px-3 py-2">
                          Shows prompts &amp; AI answers
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>

          {/* ROW 3: 05 EXAMPLE: FALLBACK LOGIC | 06 STEPS IN WORKFLOW + 07 REAL WORLD ANALOGY */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 print:grid-cols-2">
            {/* 05 EXAMPLE: FALLBACK LOGIC */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
              <div className="flex items-center gap-2.5 border-b border-pink-200 bg-pink-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  05
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  EXAMPLE: FALLBACK LOGIC
                </h2>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
                <div className="relative rounded-xl bg-[#071836] p-3.5 font-mono text-[11.5px] leading-relaxed text-slate-100 shadow-inner">
                  <span className="absolute top-2.5 right-3 text-[11px] font-bold text-cyan-300">
                    TypeScript
                  </span>
                  <pre className="overflow-x-auto whitespace-pre-wrap">
                    <code>
                      <span className="text-emerald-400">
                        {"// Try primary model first, fallback if 503\n"}
                      </span>
                      <span className="text-sky-300">const</span>{" "}
                      <span className="text-white">models</span>{" "}
                      <span className="text-pink-300">=</span>{" "}
                      <span className="text-amber-300">
                        {`["gemini-4-hydrogen", "gemini-3.5-flash-lite"]`}
                      </span>
                      {";\n"}
                      <span className="text-sky-300">for</span>{" "}
                      <span className="text-white">(</span>
                      <span className="text-sky-300">const</span>{" "}
                      <span className="text-white">model</span>{" "}
                      <span className="text-sky-300">of</span>{" "}
                      <span className="text-white">models) {"{\n"}</span>
                      {"  "}
                      <span className="text-sky-300">const</span>{" "}
                      <span className="text-white">res</span>{" "}
                      <span className="text-pink-300">=</span>{" "}
                      <span className="text-sky-300">await</span>{" "}
                      <span className="text-cyan-300">ai.interactions.create</span>
                      {"({\n"}
                      {"    model, input: userMsg, system_instruction\n"}
                      {"  });\n"}
                      {"  "}
                      <span className="text-sky-300">if</span>{" "}
                      {"(res.output_text) "}
                      <span className="text-sky-300">return</span>{" "}
                      {"res.output_text;\n}"}
                    </code>
                  </pre>
                </div>

                {/* Sample Chat Box */}
                <div className="rounded-xl border border-sky-200 bg-sky-50/90 px-3.5 py-2.5">
                  <p className="mb-1 text-[12px] font-black text-blue-800">
                    Sample Chat (Browser)
                  </p>
                  <div className="space-y-0.5 font-mono text-[11px] text-slate-800">
                    <p>
                      <span className="font-bold text-blue-700">You :</span> How can I
                      handle customer price objections?
                    </p>
                    <p>
                      <span className="font-bold text-emerald-700">Bot :</span> Focus on
                      value first, ask discovery questions, and share a real example ...
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Right Column: 06 + 07 stacked */}
            <div className="flex flex-col justify-between gap-3.5">
              {/* 06 STEPS IN THE WORKFLOW */}
              <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
                <div className="flex items-center gap-2.5 border-b border-amber-200 bg-amber-100/90 px-4 py-2">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                    06
                  </span>
                  <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                    STEPS IN THE WORKFLOW
                  </h2>
                </div>

                <div className="flex items-start justify-between gap-1 px-4 py-3.5">
                  {[
                    {
                      num: "1",
                      title: "User",
                      desc: "sends a question",
                      color: "bg-blue-500",
                    },
                    {
                      num: "2",
                      title: "Frontend",
                      desc: "posts to /api/chat",
                      color: "bg-emerald-500",
                    },
                    {
                      num: "3",
                      title: "Backend",
                      desc: "calls primary (4-hydro)",
                      color: "bg-amber-500",
                    },
                    {
                      num: "4",
                      title: "Fallback",
                      desc: "if 503 (3.5-lite)",
                      color: "bg-rose-500",
                    },
                    {
                      num: "5",
                      title: "Reply",
                      desc: "shown in the chat",
                      color: "bg-purple-500",
                    },
                  ].map((step, idx, arr) => (
                    <React.Fragment key={step.num}>
                      <div className="flex w-[17%] flex-col items-center text-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black text-white shadow-sm ${step.color}`}
                        >
                          {step.num}
                        </div>
                        <p className="mt-1.5 text-[11.5px] font-black text-slate-900">
                          {step.title}
                        </p>
                        <p className="text-[10px] font-semibold leading-tight text-slate-600">
                          {step.desc}
                        </p>
                      </div>
                      {idx < arr.length - 1 && (
                        <ArrowRight className="mt-2.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </section>

              {/* 07 REAL WORLD ANALOGY */}
              <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md">
                <div className="flex items-center gap-2.5 border-b border-indigo-200 bg-indigo-100/90 px-4 py-2">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                    07
                  </span>
                  <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                    REAL WORLD ANALOGY
                  </h2>
                </div>

                <div className="flex items-start justify-between gap-1 px-4 py-3.5">
                  {[
                    {
                      title: "Founder / Student",
                      desc: "asks a business doubt",
                      color: "text-blue-600 bg-blue-50 border-blue-200",
                    },
                    {
                      title: "Business Coach",
                      desc: "answers first (Primary)",
                      color: "text-amber-600 bg-amber-50 border-amber-200",
                    },
                    {
                      title: "Senior Advisor",
                      desc: "helps if busy (Fallback)",
                      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
                    },
                    {
                      title: "Domain Expert",
                      desc: "gives clear practical plan",
                      color: "text-rose-600 bg-rose-50 border-rose-200",
                    },
                  ].map((item, idx, arr) => (
                    <React.Fragment key={item.title}>
                      <div className="flex w-[22%] flex-col items-center text-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full border ${item.color}`}
                        >
                          <User className="h-5 w-5" />
                        </div>
                        <p className="mt-1.5 text-[11px] font-black leading-tight text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[10px] font-semibold leading-tight text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                      {idx < arr.length - 1 && (
                        <ArrowRight className="mt-2.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* ROW 4: 08 KEY FEATURES | TRY IT LIVE (QR CODE) */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12 print:grid-cols-12">
            {/* 08 KEY FEATURES */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-md md:col-span-7 print:col-span-7">
              <div className="flex items-center gap-2.5 border-b border-emerald-200 bg-emerald-100/90 px-4 py-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-black text-white">
                  08
                </span>
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  KEY FEATURES
                </h2>
              </div>

              <ul className="flex-1 space-y-2 px-5 py-3 text-[13px] font-bold text-slate-800">
                {[
                  "AI-powered instant responses across Sales, Marketing, HR & Business Management.",
                  "Simple explanations with real-world examples and step-by-step guidance.",
                  "Suggested topic starter buttons and session chat history for follow-ups.",
                  "Interactive question-answer system with mobile-friendly responsive UI.",
                  "Deployed live 24/7 on Vercel with secure backend Gemini integration.",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* TRY IT LIVE */}
            <section className="flex flex-col overflow-hidden rounded-2xl border-2 border-amber-300 bg-white shadow-md md:col-span-5 print:col-span-5">
              <div className="border-b border-amber-200 bg-amber-100 px-4 py-2 text-center">
                <h2 className="text-[17px] font-black tracking-wide text-slate-900 uppercase">
                  TRY IT LIVE
                </h2>
              </div>

              <div className="flex flex-1 items-center justify-between gap-4 px-4 py-3">
                <div className="flex shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-white p-2 shadow-xs">
                  {chatbotUrl ? (
                    <QRCodeSVG
                      value={chatbotUrl}
                      size={116}
                      bgColor="#ffffff"
                      fgColor="#0f172a"
                      level="H"
                      includeMargin={false}
                    />
                  ) : (
                    <div className="flex h-[116px] w-[116px] items-center justify-center bg-slate-100 text-[10px] font-semibold text-slate-500">
                      Loading QR...
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col items-center text-center">
                  <div className="flex items-center gap-1.5 text-slate-900">
                    <ScanLine className="h-5 w-5 text-indigo-700" />
                    <span className="text-[15px] font-black tracking-wide uppercase">
                      SCAN ME
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] font-semibold leading-snug text-slate-600">
                    Point your phone camera at the code to open the live chatbot
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-[10.5px] font-bold text-blue-700">
                    <Link2 className="h-3.5 w-3.5 shrink-0" />
                    <span className="max-w-[175px] truncate">
                      {chatbotUrl || "Loading live URL..."}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* 4. BOTTOM STUDENT DETAILS BAR */}
        <footer className="bg-[#040d21] text-white">
          <div className="flex items-center justify-center gap-3 border-t border-blue-900/70 bg-[#071635] px-4 py-1.5 text-[12px] font-extrabold tracking-widest uppercase">
            <span className="text-amber-400">◄</span>
            <span className="text-white">COLLEGE PROJECT SHOWCASE</span>
            <span className="text-amber-400">&nbsp;•&nbsp; BIZSPHERE AI</span>
            <span className="text-amber-400">►</span>
          </div>

          <div className="relative flex justify-center">
            <span className="-mt-2.5 rounded-full bg-cyan-400 px-5 py-0.5 text-[10.5px] font-black tracking-[0.16em] text-slate-950 uppercase shadow-sm">
              STUDENT DETAILS
            </span>
          </div>

          <div className="grid grid-cols-2 divide-x divide-blue-900/70 px-4 pt-2 pb-3 sm:grid-cols-4 print:grid-cols-4">
            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                <User className="h-3.5 w-3.5" />
              </div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Student Name
              </p>
              <p className="text-[13px] font-extrabold text-white">
                Pranav Vijay Patil
              </p>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300">
                <Hash className="h-3.5 w-3.5" />
              </div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Roll Number
              </p>
              <p className="text-[13px] font-extrabold text-white">36</p>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                <Layers className="h-3.5 w-3.5" />
              </div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Division
              </p>
              <p className="text-[13px] font-extrabold text-white">C</p>
            </div>

            <div className="flex flex-col items-center justify-center px-2 text-center">
              <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-purple-400/20 text-purple-300">
                <GraduationCap className="h-3.5 w-3.5" />
              </div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                ZPRN Number
              </p>
              <p className="text-[13px] font-extrabold text-cyan-300">125UAD1262</p>
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
}
