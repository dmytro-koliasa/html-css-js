import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/styles/globals.scss";

const openSans = localFont({
  src: "./fonts/opensans-regular.woff2",
  variable: "--font-base",
});

const oswald = localFont({
  src: "./fonts/oswald-bold.woff2",
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Главная",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${openSans.variable} ${oswald.variable}`}>
      <body>{children}</body>
    </html>
  );
}
