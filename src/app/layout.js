import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FixedInstaIcon from "@/components/FixedInstaIcon";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kashish 2025 | SVNIT Freshers Party",
  description:
    "Kashish 2025 is the annual freshers' party of Sardar Vallabhbhai National Institute of Technology (SVNIT). Join us for an unforgettable celebration of music, arts, creativity, and student life.",
  keywords: "Kashish 2025, SVNIT, Freshers Party, College Festival, Music, Arts, Student Event",
  authors: [{ name: "SVNIT Student Council" }],
  creator: "SVNIT",
  metadataBase: new URL("http://localhost:3000/"),
  openGraph: {
    title: "Kashish 2025 | SVNIT Freshers Party",
    description:
      "Experience the excitement of Kashish 2025, SVNIT’s annual freshers’ party, with music, arts, and unforgettable celebrations.",
    url: "/",
    siteName: "Kashish 2025",
    type: "website",
    images: [
      {
        url: "/kashish-og.jpg",
        width: 1200,
        height: 630,
        alt: "Kashish 2025 - SVNIT Freshers Party",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en hydrated">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <FixedInstaIcon/>
      </body>
    </html>
  );
}
