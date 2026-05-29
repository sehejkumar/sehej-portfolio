//layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})


export const metadata: Metadata = {
  title: "Sehej Kumar — Prospective Backend & AI Engineer",
  description: "CS student at UT Austin. Building production-grade backend systems and AI pipelines.",
  openGraph:{
    title: 'Sehej Kumar',
    description : 'Backend & AI Engineer. UT Austin CS, graduating Dec 2026.',
    url: 'https://sehejkumar.vercel.app'
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}){
  return(
    <html lang="en" className={inter.variable}>
      <body>
        {children}
      </body>
    </html>
  )
}