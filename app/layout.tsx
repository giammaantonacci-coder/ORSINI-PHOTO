import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: {
      default: "Riccardo Orsini — Fotografo",
      template: "%s — Riccardo Orsini",
    },
    description:
      "Fotografia di matrimonio, campagne fashion e ritratti con uno stile raffinato, diretto e contemporaneo.",
    icons: {
      icon: "/icon.png",
      shortcut: "/icon.png",
      apple: "/icon.png",
    },
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: "Riccardo Orsini Photography",
      title: "Riccardo Orsini — Immagini che restano addosso",
      description:
        "Matrimoni, campagne fashion e ritratti con una direzione raffinata e decisa.",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Riccardo Orsini Photography" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Riccardo Orsini — Immagini che restano addosso",
      description: "Matrimoni, fashion e persone. La presenza, non la posa.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
