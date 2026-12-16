import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "./components/ScrollToTop";
import { AOSInit } from "./components/AOSInit";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const viewport: Viewport = {
  themeColor: "#08121E",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://worldaishow.com"),
  title: "World AI Show – Healthcare & Diagnostics | Dubai · 2–3 June 2027",
  description:
    "The two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. 300+ hospital, lab, payer and regulator decision-makers. 2–3 June 2027. Event by Trescon.",
  icons: {
    icon: [{ url: "/dubai/healthcare/favicon.png", type: "image/png" }],
    shortcut: "/dubai/healthcare/favicon.png",
    apple: "/dubai/healthcare/favicon.png",
  },
  openGraph: {
    title: "World AI Show – Healthcare & Diagnostics · Dubai · 2–3 June 2027",
    description: "Where healthcare AI gets approved, reimbursed and bought.",
    type: "website",
    images: [
      {
        url: "https://worldaishow.com/assets/img/wais.jpg?v=4",
        width: 1200,
        height: 630,
        alt: "World AI Show – Healthcare & Diagnostics · Dubai · 2–3 June 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "World AI Show – Healthcare & Diagnostics · Dubai · 2–3 June 2027",
    description: "Where healthcare AI gets approved, reimbursed and bought.",
    images: ["https://worldaishow.com/assets/img/wais.jpg?v=4"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans bg-[#08121E] text-[#F7F9FC] selection:bg-[#0069B8] selection:text-white">
        <AOSInit />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
