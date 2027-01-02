import type { Metadata } from "next";
import { Nunito_Sans, Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ChatAssistant from "@/components/ChatAssistant";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "MediConnect | Find and book trusted doctors",
  description: "Search doctors by specialty, book appointments and manage your care in one place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${nunito.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatAssistant />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}