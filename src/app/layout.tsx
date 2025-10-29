import { Metadata } from "next"
import "./globals.css"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"

export const metadata: Metadata = {
  title: "Elite AI App Store - Discover the Best AI Tools",
  description: "Explore thousands of AI-powered tools to supercharge your workflow",
  metadataBase: new URL("https://eliteaiappstore.com"),
  openGraph: {
    title: "Elite AI App Store - Discover the Best AI Tools",
    description: "Explore thousands of AI-powered tools to supercharge your workflow",
    url: "https://eliteaiappstore.com",
    siteName: "Elite AI App Store",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
