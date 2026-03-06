import "./globals.css";
import PageReveal from "@/components/PageReveal";
import type { Metadata } from "next";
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
          <PageReveal />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
