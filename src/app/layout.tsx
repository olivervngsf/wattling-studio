import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wattling Studio — Portrait Photography",
  description:
    "Wattling Studio is a portrait photography studio shooting bold, cinematic portraits in light, shadow, and color.",
  metadataBase: new URL("https://wattling.studio"),
  openGraph: {
    title: "Wattling Studio",
    description:
      "Bold, cinematic portrait photography in light, shadow, and color.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08070a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
