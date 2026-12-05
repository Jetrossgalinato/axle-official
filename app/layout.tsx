import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Sans } from "next/font/google";
import { NavProvider } from "./components/NavContext";
import NavPill from "./components/NavPill";
import SideNav from "./components/SideNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jetross Galinato - Software Engineer",
  description: "Jetross Galinato - Software Engineer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#181A18] font-sans text-zinc-100">
        <NavProvider>
          <SideNav />
          <NavPill />
          <div className="flex min-h-full flex-1 flex-col md:pl-44">
            {children}
          </div>
        </NavProvider>
      </body>
    </html>
  );
}
