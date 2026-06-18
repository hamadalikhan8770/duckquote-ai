import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DuckQuote AI",
  description: "A lightweight restored quoting workspace for portfolio verification.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
