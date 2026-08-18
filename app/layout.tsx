import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "ollim-worship-guide.hangi87.chatgpt.site";
  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const protocol = forwardedProtocol ?? (isLocal ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "Ollim Worship · Busking Mission",
    description:
      "Ollim Worship 버스킹 미션의 오디오 연결, 꽃과 말씀 나눔팀, 기도팀과 사운드체크 가이드.",
    applicationName: "Ollim Worship Busking Mission",
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "32x32" },
        { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/favicon-512.png", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/favicon.ico",
      apple: [
        { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
      ],
    },
    openGraph: {
      title: "Ollim Worship · Busking Mission",
      description: "음악으로 마음을 연결하고, 말씀과 기도로 복음을 전합니다.",
      type: "website",
      locale: "ko_KR",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "Ollim Worship Busking Mission — Connect, Share, Pray",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Ollim Worship · Busking Mission",
      description: "Connect · Share · Pray",
      images: [imageUrl],
    },
  };
}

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
