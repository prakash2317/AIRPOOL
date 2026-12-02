import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Sora, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Airpool – Aviation-Grade AI Airport Shared Cabs | Hyderabad (HYD)",
  description:
    "Your flight. Your route. Shared fare. Airpool matches passengers heading to the same corridor, with AI-guided matching, verified drivers, and a smooth airport arrival experience.",
  keywords: [
    "Airport shared cab", "RGIA Hyderabad taxi share", "Airport cab pooling",
    "Gachibowli airport cab", "Hyderabad airport ride share", "SmartMatch AI ride sharing",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={`${inter.className} min-h-full flex flex-col bg-[#070b12] text-[#f5f7fa] antialiased app-shell`}>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
