import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ollim Worship · Audio Onboarding",
  description:
    "Ollim Worship의 12채널 오디오 연결, 장비, 채널 배정과 사운드체크 가이드.",
  applicationName: "Ollim Worship Audio Onboarding",
  openGraph: {
    title: "Ollim Worship · Audio Onboarding",
    description: "연결부터 사운드체크까지, 한 화면에서.",
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101b19",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
