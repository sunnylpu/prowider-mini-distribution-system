import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prowider - Lead Distribution System",
  description: "Fair and efficient lead allocation system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <a href="/" className="text-2xl font-bold">
              🚀 Prowider
            </a>
            <div className="space-x-4">
              <a href="/request-service" className="hover:text-blue-200">
                Request Service
              </a>
              <a href="/dashboard" className="hover:text-blue-200">
                Dashboard
              </a>
              <a href="/test-tools" className="hover:text-blue-200">
                Test Tools
              </a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
