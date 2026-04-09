import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CRUD NextJs|ReactQuery|Prisma|TypeScript",
  description: "Technologies: Nextjs | ReactQuery | TypeScript | Prisma con PostgreSQL",
  openGraph: {
    title: 'CRUD Proyect',
    description: 'CRUD React Query 🚀',
    url: 'https://crud-reactquery.vercel.app/',
    siteName: "Camilo's proyects 🚀",
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
