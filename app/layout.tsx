import { Inter, IBM_Plex_Serif } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Metadata } from "next";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ibm-plex-serif",
})

export const metadata:Metadata={
  title: "Horizon",
  description: "Horizon is a modern banking platform that provides a seamless and secure banking experience for individuals and businesses. With Horizon, you can manage your finances, make payments, and access a range of financial services all in one place.",
  icons: {
    icon: "/icons/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
 
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${ibmPlexSerif.variable} `}
    >
      <body>
        {/* <ThemeProvider> */}
          {children}
          {/* </ThemeProvider> */}
      </body>
    </html>
  )
}
