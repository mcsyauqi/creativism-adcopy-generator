import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ad Copy Generator | Creativism",
  description: "Generate high-converting ad copy for Google Ads and Meta Ads with AI",
  keywords: ["ad copy", "google ads", "meta ads", "facebook ads", "instagram ads", "copywriting", "AI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
