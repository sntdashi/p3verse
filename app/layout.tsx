import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const _poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})
const _inter = Inter({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TI 2025 KIP P3 - Aksi, Reaksi, dan Inovasi",
  description: "Landing page kelas Teknik Informatika 2025 KIP P3 - Aktif, Reaktif, dan Inovatif",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  )
}
