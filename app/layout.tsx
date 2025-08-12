
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "말씀한길 - 설교/말씀공부",
  description: "설교 · 말씀 · 주석 · Q&A를 한 곳에서",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen">
        <header className="sticky top-0 z-10 border-b bg-white">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
            <h1 className="text-xl font-bold">말씀한길</h1>
            <nav className="text-sm text-gray-600">대한예수교장로회 합동 기반</nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
      </body>
    </html>
  );
}
