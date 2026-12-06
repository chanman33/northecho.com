import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F7F6F3",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.northecho.com"),
  title: {
    default: "North Echo",
    template: "%s · North Echo",
  },
  description:
    "North Echo is an investment firm focused on the compute infrastructure behind AI.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    images: [
      {
        url: "/og-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "North Echo",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Georgia is a system font and needs no loading. Carlito covers devices without Calibri. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Carlito:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
