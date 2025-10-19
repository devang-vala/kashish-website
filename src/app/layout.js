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
      "Experience the energy of Kashish 2025 — SVNIT's annual freshers' party happening on 8–9 November 2025. Celebrate music, dance, and togetherness!",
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
    description: "Kashish 2025 is the annual Freshers' Party of SVNIT Surat, organized by the Student Council. Join us on 8–9 November 2025 for music, dance, and celebration.",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="ICqDJUuF_ho7F2zt6-zIxLm4XSmBptH9co5w4DhXq3k" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
        />
        <link rel="preload" as="video" href="/loader.mp4" type="video/mp4" />
        <link rel="preload" as="video" href="/loader_mobile.mp4" type="video/mp4" />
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
