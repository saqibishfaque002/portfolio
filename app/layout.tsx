import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://saqib-ishfaque-portfolio.vercel.app").replace(/\/+$/, "")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saqib Ishfaque – Senior Laravel & PHP Engineer, Karachi",
    template: "%s | Saqib Ishfaque",
  },
  description:
    "Senior Software Engineer in Karachi with 5+ years building scalable PHP, Laravel & MySQL systems: POS, REST APIs and payment integrations. Open to remote roles.",
  keywords: [
    "Senior Software Engineer",
    "PHP",
    "Laravel",
    "MySQL",
    "REST APIs",
    "POS",
    "SaaS",
    "Payment Integration",
    "Senior Laravel Engineer",
    "Senior Backend Engineer",
    "System Design",
    "API Security",
    "Software Engineer Karachi",
    "Remote Software Engineer",
    "Saqib Ishfaque",
    "Saqib Ishfaque Laravel",
    "Senior Laravel Developer Karachi",
    "Senior PHP Developer Pakistan",
    "Laravel Engineer Pakistan remote",
    "POS software developer Pakistan",
    "Payment gateway integration developer Pakistan",
  ],
  authors: [{ name: "Saqib Ishfaque", url: siteUrl }],
  creator: "Saqib Ishfaque",
  publisher: "Saqib Ishfaque",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Saqib Ishfaque – Senior Laravel & PHP Engineer, Karachi",
    description:
      "Senior Software Engineer in Karachi with 5+ years building scalable PHP, Laravel & MySQL systems: POS, REST APIs and payment integrations. Open to remote roles.",
    siteName: "Saqib Ishfaque Portfolio",
    images: [
      {
        url: "/saqib-ishfaque-senior-software-engineer-og.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Saqib Ishfaque - Senior Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saqib Ishfaque – Senior Laravel & PHP Engineer, Karachi",
    description:
      "Senior Software Engineer in Karachi with 5+ years building scalable PHP, Laravel & MySQL systems: POS, REST APIs and payment integrations. Open to remote roles.",
    creator: "@saqibishfaque",
    images: [
      {
        url: "/saqib-ishfaque-senior-software-engineer-og.jpg",
        alt: "Saqib Ishfaque - Senior Software Engineer",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg?v=2",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // JSON-LD structured data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Saqib Ishfaque",
    url: siteUrl,
    jobTitle: "Senior Software Engineer",
    description:
      "Senior Software Engineer specializing in PHP, Laravel, MySQL, REST APIs, POS systems, SaaS platforms and payment integrations",
    worksFor: {
      "@type": "Organization",
      name: "Indolj Pvt. Ltd.",
      parentOrganization: { "@type": "Organization", name: "SYMITS" },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "Pakistan",
    },
    email: "saqibishfaquekhi@gmail.com",
    knowsAbout: [
      "PHP",
      "Laravel",
      "MySQL",
      "REST APIs",
      "System Design",
      "Payment Gateway Integration",
      "POS Systems",
      "SaaS Platforms",
      "Firebase",
      "Microsoft Dynamics",
      "Stripe",
      "QuickBooks",
      "JavaScript",
      "Linux",
      "AWS EC2",
      "Docker",
      "Grafana",
      "Loki",
      "Server Management",
      "AI-Assisted Development",
      "Redis",
      "Nginx",
      "CI/CD",
      "PHPUnit",
      "Microservices",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Strategic Planning in the AI Age",
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: "Life Global" },
      url: "https://www.life-global.org/certificate/e225131e-1544-48b2-9e2b-41c7bd49e422",
    },
    sameAs: [
      "https://github.com/saqibishfaque002",
      "https://linkedin.com/in/saqibishfaque002",
      // Add other social profiles here
    ],
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Saqib Ishfaque Portfolio",
    url: siteUrl,
    description:
      "Portfolio of Saqib Ishfaque, Senior Software Engineer specializing in PHP, Laravel, POS and SaaS platforms",
    author: {
      "@type": "Person",
      name: "Saqib Ishfaque",
    },
    inLanguage: "en-US",
  }

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
