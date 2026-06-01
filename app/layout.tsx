import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetLink Pakistan | NFC + QR Pet ID Tags",
  description:
    "NFC + QR Pet ID tags that help anyone who finds your pet reach you instantly. No app needed.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
