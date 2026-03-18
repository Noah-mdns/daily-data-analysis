import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Growth Copilot | AI-Powered Growth Diagnosis",
  description:
    "Structured growth analysis and optimization for overseas utility products and Middle East markets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
