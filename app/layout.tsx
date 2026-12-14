import type { Metadata, Viewport } from "next";
import { Manrope, Poppins } from "next/font/google";
import { siteUrl } from "@/lib/site-config";
import { undoExtensionChanges } from "@/lib/undo-extension-changes";
import "./globals.css";

// Same font pairing as the live Lumos Global website
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: "/images/brand/lumos-logo-dark.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript is running, so scroll animations never hide content without it */}
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {process.env.NODE_ENV === "development" && (
          <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: undoExtensionChanges }} />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
