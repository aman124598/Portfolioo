import type React from "react"
import type { Metadata } from "next"
import { Outfit, Playfair_Display, Calistoga } from "next/font/google"
import "./globals.css"
import "./portfolio.css"
import "./pages.css"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const calistoga = Calistoga({
  subsets: ["latin"],
  variable: "--font-calistoga",
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "Aman | Cybersecurity & Full Stack Development",
  description:
    "Aman is a cybersecurity professional in Bengaluru working on security assessments, GRC and web applications.",
  keywords:
    "full stack developer, cybersecurity, react developer, next.js developer, ethical hacking, computer science, bangalore",
  authors: [{ name: "AMAN" }],
  openGraph: {
    title: "Aman | Cybersecurity & Full Stack Development",
    description: "Building secure, innovative web applications and exploring cybersecurity",
    type: "website",
  },

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} ${calistoga.variable}`} suppressHydrationWarning>
      <body className={outfit.className}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
            <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
