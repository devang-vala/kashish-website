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
    "Kashish 2025 is the annual freshers' party of Sardar Vallabhbhai National Institute of Technology (SVNIT). Join us on 8–9 November 2025 for two unforgettable nights of music, arts, and student celebration.",
  verification: {
    google: "ICqDJUuF_ho7F2zt6-zIxLm4XSmBptH9co5w4DhXq3k",
  },
  keywords:
    "Kashish 2025, SVNIT, NIT-Surat, Freshers Party, College Festival, Music, Arts, Student Event, Cultural Night, Dance, Celebration",
  authors: [{ name: "SVNIT Student Council" }],
  creator: "SVNIT",
  metadataBase: new URL("https://kashish-svnit.vercel.app/"), // replace with your actual domain
  openGraph: {
    title: "Kashish 2025 | SVNIT Freshers Party",
    description:
      "Experience the energy of Kashish 2025 — SVNIT’s annual freshers’ party happening on 8–9 November 2025. Celebrate music, dance, and togetherness!",
    url: "https://kashish-svnit.vercel.app/",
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
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Kashish 2025 - SVNIT Freshers Party",
    description:
      "Kashish 2025 is the annual Freshers’ Party of SVNIT Surat, organized by the Student Council. Join us on 8–9 November 2025 for music, dance, and celebration.",
    startDate: "2025-11-08T18:00",
    endDate: "2025-11-09T23:59",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ichchhanath, Dumas Road",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "395007",
        addressCountry: "IN",
      },
    },
    image: ["https://kashish-svnit.vercel.app/kashish-og.jpg"],
    organizer: {
      "@type": "CollegeOrUniversity",
      name: "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
      url: "https://svnit.ac.in",
    },
    performer: {
      "@type": "Organization",
      name: "SVNIT Student Council",
    },
  };

  return (
<<<<<<< HEAD
    <html lang="en" suppressHydrationWarning>
      <meta name="google-site-verification" content="ICqDJUuF_ho7F2zt6-zIxLm4XSmBptH9co5w4DhXq3k" />
=======
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="ICqDJUuF_ho7F2zt6-zIxLm4XSmBptH9co5w4DhXq3k"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
        />
      </head>
>>>>>>> e3319355e8cdfb1dd7b2d3fa7d7a460db58cc1cf
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
        <FixedInstaIcon />
      </body>
    </html>
  );
}
