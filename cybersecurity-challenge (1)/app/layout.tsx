import type React from "react"
import type { Metadata } from "next"
import { Courier_Prime } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "CYBERCRYPT CHALLENGE",
  description: "Decrypt. Break. Unlock.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-mono antialiased ${courierPrime.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
