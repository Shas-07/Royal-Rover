import type { Metadata } from "next";

export const siteConfig = {
  name: "Royal Rover",
  title: "Royal Rover | Building the Future of Decentralized Finance",
  description:
    "Royal Rover is a next-generation blockchain ecosystem delivering secure, transparent, and scalable DeFi solutions on Binance Smart Chain. Community-driven innovation for global participation.",
  url: "https://www.royalrover.io",
  ogImage: "/logo.png",
  keywords: [
    "Royal Rover",
    "DeFi",
    "Binance Smart Chain",
    "BSC",
    "Web3",
    "blockchain",
    "decentralized finance",
    "USDT BEP20",
    "smart contracts",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: "Royal Rover" }],
  creator: "Royal Rover",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.ogImage}`,
  description: siteConfig.description,
  sameAs: [],
};
