import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TrashRoute - Smart Navigation for Smarter Routes",
  description: "Route planning and turn-by-turn navigation designed specifically for trash collection routes. Save time, fuel, and stress on every route.",
  keywords: ["TrashRoute", "route planning", "navigation", "trash collection", "waste management", "GPX", "turn-by-turn", "iOS", "fleet management"],
  authors: [{ name: "TrashRoute Team" }],
  icons: {
    icon: "/trashroute-icon.png",
  },
  openGraph: {
    title: "TrashRoute - Smart Navigation for Smarter Routes",
    description: "Route planning and turn-by-turn navigation designed specifically for trash collection routes.",
    url: "https://trashroute.app",
    siteName: "TrashRoute",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TrashRoute - Smart Navigation for Smarter Routes",
    description: "Route planning and turn-by-turn navigation designed specifically for trash collection routes.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
