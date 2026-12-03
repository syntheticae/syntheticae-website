import type { Metadata, Viewport } from "next";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0A0908",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Syntheticae — Software for a quieter life.",
  description:
    "Syntheticae is an independent software studio creating small, careful apps for money, focus, words, memory, and light. Accrual, Rimba, TTS Bareng, Noticed, and Trouvaille.",
  metadataBase: new URL("https://syntheticae-website.thesyntheticae.workers.dev/"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Syntheticae",
    title: "Syntheticae — Software for a quieter life.",
    description:
      "Syntheticae is an independent software studio creating small, careful apps for money, focus, words, memory, and light.",
    url: "https://syntheticae-website.thesyntheticae.workers.dev/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Syntheticae Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syntheticae — Software for a quieter life.",
    description:
      "Syntheticae is an independent software studio creating small, careful apps for money, focus, words, memory, and light.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio",
      "name": "Syntheticae",
      "url": "https://syntheticae-website.thesyntheticae.workers.dev/",
      "logo": "https://syntheticae-website.thesyntheticae.workers.dev/apple-touch-icon.png",
      "description":
        "At the intersection of logic and imagination. Creating enduring software through the power of synthesis.",
      "sameAs": ["https://www.instagram.com/synthetic.ae/"],
    },
    {
      "@type": "SoftwareApplication",
      "name": "TTS Bareng",
      "operatingSystem": "iOS",
      "applicationCategory": "GameApplication",
      "inLanguage": "id",
      "description":
        "Kata-kata, dimainkan bareng. Permainan teka-teki silang multipemain modern dengan 220 bab, 2.652 kata KBBI, papan ko-op langsung, Arena 1v1, dan Daily Rush.",
      "url": "https://apps.apple.com/id/app/tts-bareng-teka-teki-silang/id6825594780",
      "installUrl": "https://apps.apple.com/id/app/tts-bareng-teka-teki-silang/id6825594780",
      "sameAs": ["https://www.instagram.com/mabar.tekatekisilang/"],
      "publisher": { "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio" },
    },
    {
      "@type": "SoftwareApplication",
      "name": "Accrual",
      "operatingSystem": "Web, iOS",
      "applicationCategory": "FinanceApplication",
      "description":
        "Where numbers become foresight. Private financial intelligence with voice input, receipt OCR, bank-statement parsing, NFC e-money, Monte Carlo simulation, and FIRE projections.",
      "url": "https://apps.apple.com/id/app/accrual-expense-budget-log/id6825272166",
      "installUrl": "https://apps.apple.com/id/app/accrual-expense-budget-log/id6825272166",
      "sameAs": [
        "https://www.instagram.com/accrual.app/",
        "https://accrual-dashboard.accrual-project-app.workers.dev/",
      ],
      "publisher": { "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio" },
    },
    {
      "@type": "SoftwareApplication",
      "name": "Rimba",
      "operatingSystem": "iOS, Web",
      "applicationCategory": "ProductivityApplication",
      "description":
        "Where attention becomes a forest. Focus timer where a 3D tree grows in real time, with co-op planting and weekly streaks.",
      "url": "https://apps.apple.com/id/app/rimba-focus-digital-forest/id6825621183",
      "installUrl": "https://apps.apple.com/id/app/rimba-focus-digital-forest/id6825621183",
      "sameAs": ["https://www.instagram.com/rimba.app/"],
      "publisher": { "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio" },
    },
    {
      "@type": "SoftwareApplication",
      "name": "Noticed",
      "operatingSystem": "iOS, Web",
      "applicationCategory": "LifestyleApplication",
      "description":
        "Where a passing moment becomes permanent. Field notebook and editorial journal with a 3D spatial bookshelf, manuscript stream, inline highlighter, and Zen Reading Mode.",
      "url": "https://apps.apple.com/id/app/noticed-notes-on-noticing/id6825621463",
      "installUrl": "https://apps.apple.com/id/app/noticed-notes-on-noticing/id6825621463",
      "sameAs": ["https://www.instagram.com/noticeed.app/"],
      "publisher": { "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio" },
    },
    {
      "@type": "SoftwareApplication",
      "name": "Trouvaille",
      "operatingSystem": "iOS",
      "applicationCategory": "PhotographyApplication",
      "description":
        "In the quiet light. A quiet 35mm film camera, darkroom, and editorial composition studio for iPhone.",
      "url": "https://apps.apple.com/id/app/trouvaille-camera-editor/id6837070541",
      "installUrl": "https://apps.apple.com/id/app/trouvaille-camera-editor/id6837070541",
      "sameAs": ["https://www.instagram.com/trooou.vaille/"],
      "publisher": { "@id": "https://syntheticae-website.thesyntheticae.workers.dev/#studio" },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-[#0A0908] text-[#EDEAE4]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Geist:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0A0908] text-[#EDEAE4] antialiased selection:bg-[#e85a2a] selection:text-white">
        <div className="film-grain" aria-hidden="true" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
