import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import IntroScreen from "@/components/IntroScreen";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Kundan Chaudhari — UX Designer",
  description: "Portfolio of Kundan Chaudhari, UX Designer based in Mumbai, India.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-black">
        {/* Grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Intro screen — first visit only */}
        <IntroScreen />

        {/* Custom cursor — desktop only */}
        <CustomCursor />

        {children}
      </body>
    </html>
  );
}
