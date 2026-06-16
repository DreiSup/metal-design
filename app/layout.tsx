import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Metal & Design | Carpintería metálica a medida en Valencia",
  description:
    "Diseñamos, fabricamos e instalamos tu proyecto en metal a medida. Puertas, cerramientos, barandillas, pérgolas, escaleras y más. Render 3D incluido antes de fabricar. Benimodo, provincia de Valencia.",
  keywords: [
    "carpintería metálica",
    "metal a medida",
    "puertas metálicas",
    "barandillas",
    "pérgolas",
    "cerramientos",
    "Valencia",
    "Benimodo",
  ],
  openGraph: {
    title: "Metal & Design | Carpintería metálica a medida en Valencia",
    description:
      "Diseñamos, fabricamos e instalamos tu proyecto en metal a medida. Render 3D incluido. Benimodo, provincia de Valencia.",
    type: "website",
    locale: "es_ES",
    siteName: "Metal & Design",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Metal & Design",
  description:
    "Carpintería metálica a medida — puertas, cerramientos, barandillas, pérgolas, escaleras, mobiliario y estructuras decorativas.",
  telephone: "+34664156239",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Benimodo",
    addressRegion: "Valencia",
    addressCountry: "ES",
  },
  areaServed: "Provincia de Valencia",
  url: "https://metalydesign.es",
  slogan: "Diseñamos tu proyecto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
