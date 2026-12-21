import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rkhushwith-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "R Khushwith Kumar | Software Engineer (Java, Spring Boot & Full Stack)",
  description:
    "Portfolio of R Khushwith Kumar – Software Engineer at Standard Chartered (Digital Banking & WRB), building enterprise Java/Spring Boot microservices, PostgreSQL/Redis backends, CI/CD pipelines on Azure DevOps, and full-stack React/Next.js systems. 277+ LeetCode DSA problems solved in Java.",
  keywords: [
    "R Khushwith Kumar",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Azure DevOps",
    "AWS",
    "GitHub Actions",
    "CI/CD",
    "DSA",
    "LeetCode",
    "Digital Banking",
    "Standard Chartered",
    "RNSIT",
    "Bengaluru",
    "Backend Engineer",
    "API Development",
    "Computer Vision",
    "PyTorch",
  ],
  authors: [{ name: "R Khushwith Kumar", url: siteUrl }],
  creator: "R Khushwith Kumar",
  icons: {
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "R Khushwith Kumar | Software Engineer (Java, Spring Boot & Full Stack)",
    description:
      "Software Engineer at Standard Chartered building Java/Spring Boot microservices, PostgreSQL systems, and full-stack web apps. 277+ LeetCode DSA in Java.",
    url: siteUrl,
    siteName: "R Khushwith Kumar – Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "R Khushwith Kumar | Software Engineer",
    description:
      "Software Engineer at Standard Chartered – Java, Spring Boot, PostgreSQL, React, Next.js. 277+ LeetCode DSA.",
  },
  verification: {
    google: "06wakztMaLqvhWFIUUecsZDXCPMng0UGm4WzxtMdv4M",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        {/* JSON-LD Structured Data – helps search engines index profile & site entity */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "R Khushwith Kumar – Portfolio",
                  description:
                    "Portfolio of R Khushwith Kumar – Software Engineer at Standard Chartered (Digital Banking & WRB).",
                  inLanguage: "en",
                },
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: "R Khushwith Kumar",
                  alternateName: "Khushwith Kumar",
                  jobTitle: "Software Engineer",
                  image: `${siteUrl}/profile.jpg`,
                  worksFor: {
                    "@type": "Organization",
                    name: "Standard Chartered",
                    url: "https://www.sc.com",
                  },
                  alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "RNS Institute of Technology (RNSIT)",
                    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
                  },
                  url: siteUrl,
                  email: "kushwith03@gmail.com",
                  sameAs: [
                    "https://github.com/kushwith03",
                    "https://www.linkedin.com/in/kushwith03/",
                    "https://leetcode.com/u/kushwith_03/",
                  ],
                  knowsAbout: [
                    "Java", "Spring Boot", "Microservices", "RESTful APIs",
                    "Node.js", "PostgreSQL", "Redis", "React", "Next.js",
                    "TypeScript", "Azure DevOps", "AWS", "GitHub Actions",
                    "Data Structures and Algorithms", "LeetCode", "Computer Vision",
                    "PyTorch", "CI/CD", "Docker", "SQL",
                  ],
                  description:
                    "Software Engineer at Standard Chartered (Digital Banking & WRB) building enterprise Java/Spring Boot microservices, PostgreSQL/Redis backends, and CI/CD pipelines. 277+ LeetCode DSA problems solved in Java.",
                },
              ],
            }),
          }}
        />
        {/* Dark-mode initialisation – runs before first paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function getInitialTheme() {
                  try {
                    const theme = localStorage.getItem('theme');
                    if (theme) return theme;
                    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  } catch (e) {
                    return 'light';
                  }
                }
                const theme = getInitialTheme();
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })()
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#F9F8F5] dark:bg-[#0B0C0E] text-stone-900 dark:text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-stone-900 focus:text-white dark:focus:bg-zinc-100 dark:focus:text-zinc-950 focus:text-xs focus:font-mono focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
