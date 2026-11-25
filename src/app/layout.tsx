import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BizSphere AI – Your Smart Business Assistant",
  description:
    "An AI-powered chatbot designed to help users understand Sales, Marketing, Human Resources and Business Management through instant answers and practical explanations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
