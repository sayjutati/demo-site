// src/app/layout.tsx
import type { Metadata } from "next";
// 🟢 日本語とサイバー風用のフォントを読み込む
import { Noto_Sans_JP, Orbitron } from "next/font/google";
import "./globals.css";

// 🟢 基本の日本語フォント（Noto Sans JP）を設定
const fontNoto = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto", // CSS変数として使えるようにする
  display: "swap",
});

// 🟢 サイバー・英語タイトル用のフォント（Orbitron）を設定
const fontOrbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron", // CSS変数として使えるようにする
  display: "swap",
});

export const metadata: Metadata = {
  title: "クリエイターWeb制作所 | デモサイト基盤",
  description: "VTuber・クリエイター特化型のWebサイト制作デモサイトです。",
};

export default function RootLayout({
  children,
} : Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      {/* 🟢 読み込んだフォントをCSS変数として body に設定 */}
      <body className={`${fontNoto.variable} ${fontOrbitron.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}