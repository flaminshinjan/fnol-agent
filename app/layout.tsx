import type { Metadata } from "next";
import "./globals.css";
import { FNOLProvider } from "@/context/FNOLContext";

export const metadata: Metadata = {
  title: "FNOL Agent | First Notice of Loss",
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
          <div className="scanline-overlay min-h-screen">{children}</div>
        </FNOLProvider>
      </body>
    </html>
  );
}
