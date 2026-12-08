import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Sahal Muhammed C N — Software Engineer | Full-Stack & Mobile Developer",
  description:
    "Software developer with over a year of experience shipping production mobile and full-stack applications in Flutter, Dart, Firebase, and Next.js/Supabase. Open to relocate.",
  openGraph: {
    title: "Sahal Muhammed C N — Software Engineer | Full-Stack & Mobile Developer",
    description:
      "Software developer with over a year of experience shipping production mobile and full-stack applications in Flutter, Dart, Firebase, and Next.js/Supabase. Open to relocate.",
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
