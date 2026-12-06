import "./globals.css";

export const metadata = {
  title: {
    default: "North Echo",
    template: "%s · North Echo",
  },
  description:
    "North Echo is an investment firm focused on the compute infrastructure behind AI.",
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
