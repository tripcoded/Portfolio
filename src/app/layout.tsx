import "./globals.css";
import PageReveal from "@/components/PageReveal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <PageReveal />

        {children}

      </body>
    </html>
  );
}