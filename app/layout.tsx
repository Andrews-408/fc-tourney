import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FC Tourney",
  description: "Random player pairing and score tracking for tournaments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
