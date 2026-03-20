import type { Metadata } from "next";
import "./globals.css";
import { FNOLProvider } from "@/context/FNOLContext";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "FNOL.AI | First Notice of Loss",
  description: "AI-powered insurance claim intake system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <FNOLProvider>
          <div className="scanline-overlay min-h-screen pb-16 md:pb-0">
            {children}
            <BottomNav />
          </div>
        </FNOLProvider>
      </body>
    </html>
  );
}
