import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/presentation/providers/theme-provider";
import { MobileContainer } from "@/presentation/components/layout/mobile-container";
import "./globals.css";

export const metadata: Metadata = {
  title: "모던 드립 | Modern Drip",
  description:
    "가지고 계신 원두를 가장 맛있게 내릴 수 있도록 도와드리는 똑똑한 커피 조수",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "모던 드립",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <MobileContainer>{children}</MobileContainer>
        </ThemeProvider>
      </body>
    </html>
  );
}
