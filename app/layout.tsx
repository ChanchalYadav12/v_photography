import Navbar from "./components/Navbar"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: {
    default: "Vaibhav Yadav | Photographer",
    template: "%s | Vaibhav Yadav",
  },
  description:
    "Photographer capturing weddings, portraits, travel, and everyday moments with a cinematic and emotional approach.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${inter.variable}`}>
      {/* Use CSS variables for colors so theme/dark-mode works: */}
      <body className={`${inter.variable} bg-black text-stone-200 antialiased font-sans`}>

        <Navbar />
        {children}
      </body>
    </html>
  )
}