import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "EasyWealth AI",
  description: "AI-first financial coach for Indian investors",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-slate-100">
      <body className="min-h-screen bg-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-6">{children}</div>
      </body>
    </html>
  );
}
