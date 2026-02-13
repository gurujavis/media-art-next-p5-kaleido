import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaleidoscopic 3D Ribbon Art",
  description: "Mesmerizing 3D ribbon sculpture with feedback trails and interactive controls",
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
