import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ReactLenis } from "lenis/react";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Toaster } from "sonner";
import DetailsProvider from "@/components/DetailsProvider";
import Header from "@/components/Header";
import Loading from "@/components/Loading";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
});

const ppWatchFont = localFont({
  src: [
    {
      path: "../../public/static/fonts/PPWatch/black.otf",
      style: "normal",
      weight: "900",
    },
    {
      path: "../../public/static/fonts/PPWatch/bold.otf",
      style: "normal",
      weight: "700",
    },
    {
      path: "../../public/static/fonts/PPWatch/light.otf",
      style: "normal",
      weight: "200",
    },
    {
      path: "../../public/static/fonts/PPWatch/medium.otf",
      style: "normal",
      weight: "500",
    },
  ],
  variable: "--font-pp-watch",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SXTR//03",
  description:
    "Explore Formula 1 telemetry, compare laps and see what goes into a fast one. SXTR//03 is a small project, still in progress.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} ${ppWatchFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Suspense fallback={<Loading />}>
          <Toaster richColors position="top-center" />
          <Header />
          <DetailsProvider>{children}</DetailsProvider>
        </Suspense>
        <ReactLenis />
      </body>
    </html>
  );
}
