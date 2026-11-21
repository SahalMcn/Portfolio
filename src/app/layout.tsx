import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Sahal Muhammed C N — Flutter Developer | Mobile Application Developer",
  description:
    "Flutter Developer with hands-on experience building and shipping production mobile applications on Google Play and App Store with 10K+ downloads. Specialized in BLoC, DDD, Pusher, Agora RTC, and international payment systems. Open to relocate.",
  openGraph: {
    title: "Sahal Muhammed C N — Flutter Developer | Mobile Application Developer",
    description:
      "Flutter Developer with hands-on experience building and shipping production mobile applications on Google Play and App Store with 10K+ downloads. Open to relocate.",
    url: "https://sahaldeveloper.vercel.app",
    siteName: "Sahal Muhammed C N Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="font-body bg-bg text-text antialiased bg-dot-pattern min-h-screen"
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
