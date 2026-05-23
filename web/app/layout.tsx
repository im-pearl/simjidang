import type { Metadata } from "next";
import { Noto_Serif_KR, Nanum_Myeongjo } from "next/font/google";
import "./globals.css";
import { Seal } from "@/components/Seal";
import { Ham } from "@/components/Ham";

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-noto-serif-kr",
  display: "swap",
});

const display = Nanum_Myeongjo({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "심지",
  description: "오래된 유물의 신묘한 힘을 빌려 마음을 처방하는 작은 상점",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${notoSerifKr.variable} ${display.variable}`}>
      <body>
        <Seal />
        {children}
        <Ham />
      </body>
    </html>
  );
}
