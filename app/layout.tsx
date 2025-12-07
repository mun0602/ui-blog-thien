import type React from "react"
import type { Metadata } from "next"
import { Geist, Lora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const lora = Lora({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Thiền Blog - Tâm An Trí Tịnh",
  description: "Khám phá con đường thiền định và chánh niệm",
  generator: "v0.app",
  keywords: ["thiền định", "chánh niệm", "thiền", "yoga", "tâm an", "bình an"],
  authors: [{ name: "Thiền Blog" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://thienblog.com",
    siteName: "Thiền Blog",
    title: "Thiền Blog - Tâm An Trí Tịnh",
    description: "Khám phá con đường thiền định và chánh niệm",
    images: [
      {
        url: "/meditation-cushion-in-peaceful-room.jpg",
        width: 1200,
        height: 630,
        alt: "Thiền Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thiền Blog - Tâm An Trí Tịnh",
    description: "Khám phá con đường thiền định và chánh niệm",
    images: ["/meditation-cushion-in-peaceful-room.jpg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${geist.className} ${lora.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
