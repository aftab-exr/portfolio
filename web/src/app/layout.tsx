import type { Metadata } from "next";
import "./globals.css";
import SeasonalBackdrop from "@/components/SeasonalBackdrop";

export const metadata: Metadata = {
  title: "Aaftab — Full-Stack AI Engineer & Data Analyst",
  description:
    "Selected software systems, native Android release, live resume, and AI portfolio concierge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SeasonalBackdrop />
        {children}
      </body>
    </html>
  );
}
