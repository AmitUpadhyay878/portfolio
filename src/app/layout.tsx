import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amit Upadhyay | MERN Stack Developer",
  description: "Full-stack developer building products with MongoDB, Express, React, and Node.js. 14+ products built from scratch, 4 live sites.",
  alternates:{
    canonical:"https://amitupadhyay.vercel.app",
    languages: {
      'en-US': '/en-US'
    },
  },
   openGraph: {
 title: "Amit Upadhyay | MERN Stack Developer",
  description: "Full-stack developer building products with MongoDB, Express, React, and Node.js. 14+ products built from scratch, 4 live sites.",
    url: 'https://amitupadhyay.vercel.app',
    type: 'website',
    images: [{ url: 'https://nextjs.org/og.png', width: 800, height: 600 }],
  },
   twitter: {
    card: 'summary_large_image',
     title: "Amit Upadhyay | MERN Stack Developer",
  description: "Full-stack developer building products with MongoDB, Express, React, and Node.js. 14+ products built from scratch, 4 live sites.",
    siteId: '1467726470533754880',
    creator: '@amitupadhyay',
    creatorId: '1467726470533754880',
    images: ['https://nextjs.org/og.png'],
  },
   robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
