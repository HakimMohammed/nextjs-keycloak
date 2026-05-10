import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import ThemeToggle from "@/components/theme-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keycloak App",
  description: "Next.js + Keycloak authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 dark:bg-neutral-950 text-gray-900 dark:text-white">
        <Providers>
          <header className="bg-white dark:bg-neutral-900 border-b border-orange-200 dark:border-orange-900 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <span className="font-semibold text-lg text-gray-900 dark:text-white">
                Keycloak App
              </span>
              <div className="ml-auto">
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-gray-200 dark:border-neutral-800 py-4">
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              Powered by{" "}
              <span className="text-orange-500 font-medium">Keycloak</span> &amp;{" "}
              Next.js
            </p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
