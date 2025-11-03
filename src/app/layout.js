import { Lato, Bebas_Neue } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import UserDetailsDialogWrapper from "@/components/UserDetailsDialogWrapper";
import ProfileCompletionGuard from "@/components/ProfileCompletionGuard";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap"
});

const baldonse = Bebas_Neue({
  variable: "--font-baldonse",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap"
});

const myCustomFont = localFont({
  src: "./fonts/Strong Matrix Display.otf",
  variable: "--font-myfont",
  display: "swap",
  fallback: ['system-ui', 'sans-serif']
});

const biotrons = localFont({
  src: "./fonts/Biotrons.otf",
  variable: "--font-biotrons",
  display: "swap",
  fallback: ['system-ui', 'sans-serif']
});


export const metadata = {
  title: "Kashish 2025 | SVNIT Freshers Party",
  description:
    "Kashish 2025 is the annual freshers' party of Sardar Vallabhbhai National Institute of Technology (SVNIT). Join us on 14–16 November 2025 for two unforgettable nights of music, arts, and student celebration.",
  keywords:
    "Kashish 2025, SVNIT, NIT-Surat, Freshers Party, College Festival, Music, Arts, Student Event, Cultural Night, Dance, Celebration",
  authors: [{ name: "SVNIT Student Council" }],
  creator: "SVNIT",
  metadataBase: new URL("https://kashish-svnit.com/"), 
  openGraph: {
    title: "Kashish 2025 | SVNIT Freshers Party",
    description:
      "Experience the energy of Kashish 2025 — SVNIT's annual freshers' party happening on 14–16 November 2025. Celebrate music, dance, and togetherness!",
    url: "https://kashish-svnit.com/",
    siteName: "Kashish 2025",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/djzfppr3j/image/upload/v1761978883/Kashish-Logo_hto4kx.png",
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
    description: "Kashish 2025 is the annual Freshers' Party of SVNIT Surat, organized by the Student Council. Join us on 14–16 November 2025 for music, dance, and celebration.",
    startDate: "2025-11-14T18:00",
    endDate: "2025-11-16T23:59",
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
    image: ["https://res.cloudinary.com/djzfppr3j/image/upload/v1761978883/Kashish-Logo_hto4kx.png"],
    organizer: {
      "@type": "CollegeOrUniversity",
      name: "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
      url: "https://svnit.ac.in",
      sameAs: ["https://www.instagram.com/kashish.svnit"]
    },
    performer: {
      "@type": "Organization",
      name: "SVNIT Student Council",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
        />
        <link rel="preload" as="fetch" href="/loader.json" type="application/json" crossOrigin="anonymous" />
        <link rel="preload" as="fetch" href="/mobile-loader.json" type="application/json" crossOrigin="anonymous" />
      </head>
      <body
        className={`${lato.variable} ${baldonse.variable} ${myCustomFont.variable} ${biotrons.variable} antialiased`}
        suppressHydrationWarning
      >
        <AuthProvider>
          <Navbar />
          <ProfileCompletionGuard>
            {children}
          </ProfileCompletionGuard>
          <Footer />
          <UserDetailsDialogWrapper />
        </AuthProvider>
      </body>
    </html>
  );
}
