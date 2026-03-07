// Shree Tisai Grand - Layout
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://shreetisai.com'),
  title: "Shree Tisai Grand | Premium 1/2/3 BHK in Kalyan East - Rare Living",
  description: "Experience Rare Living at Shree Tisai Grand - 26 storeys of elevated living with 25+ exotic amenities including rooftop infinity pool. Premium 1, 2 & 3 BHK luxury residences in Kalyan East, Thane District. Starting ₹49.99L. MahaRERA: P51700054347. Possession: December 2028.",
  keywords: [
    "Shree Tisai Grand",
    "luxury apartments Kalyan East",
    "2 BHK in Kalyan East",
    "3 BHK flats Thane District",
    "premium residences Kalyan",
    "infinity pool apartments",
    "rooftop amenities",
    "new projects Kalyan East",
    "RERA approved Kalyan",
    "investment property Thane",
    "luxury living Mumbai suburbs",
    "affordable luxury apartments"
  ],
  authors: [{ name: "Tisai Enterprises" }],
  creator: "Tisai Enterprises",
  publisher: "Shree Tisai Grand",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Shree Tisai Grand | Rare Living in Kalyan East",
    description: "Experience Rare Living at Shree Tisai Grand - 26 storeys of elevated living with 25+ exotic amenities. Premium 1, 2 & 3 BHK luxury residences starting ₹49.99L.",
    type: "website",
    locale: "en_IN",
    siteName: "Shree Tisai Grand",
    images: [
      {
        url: "/gallery-1.jpg",
        width: 1200,
        height: 630,
        alt: "Shree Tisai Grand - Premium Luxury Residences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shree Tisai Grand | Rare Living in Kalyan East",
    description: "26 storeys of elevated living with 25+ exotic amenities. Premium 1, 2 & 3 BHK from ₹49.99L.",
    images: ["/gallery-1.jpg"],
  },
  alternates: {
    canonical: "https://shreetisai.com",
  },
  category: "Real Estate",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
