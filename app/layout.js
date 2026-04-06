import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FinanceProvider } from "./context/FinanceContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Finance Dashboard",
  description: "A clean and interactive finance dashboard interface",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col`}>
        <FinanceProvider>{children}</FinanceProvider>
      </body>
    </html>
  );
}
