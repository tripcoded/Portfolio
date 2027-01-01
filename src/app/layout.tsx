import "./globals.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/space-grotesk";
import type { Metadata } from "next";
import PageReveal from "@/components/PageReveal";
import SmoothScroll from "@/components/SmoothScroll";
import ThemeProvider from "@/components/Themeprovider";

export const metadata: Metadata = {
  title: "Om Abhishek Tripathi | Portfolio",
  description:
    "Portfolio of Om Abhishek Tripathi — Software Engineer and Machine Learning Enthusiast",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SmoothScroll />
          <PageReveal />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
