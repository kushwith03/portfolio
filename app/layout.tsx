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
    "Portfolio of R Khushwith Kumar, Software Engineer at Standard Chartered (Digital Banking) and CSE (Data Science) graduate from RNSIT, building enterprise Java/Spring Boot microservices and full-stack systems.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "R Khushwith Kumar | Software Engineer",
    description:
      "Software Engineer at Standard Chartered building Java / Spring Boot microservices, PostgreSQL systems, and full-stack web apps.",
    url: siteUrl,
    siteName: "Khushwith.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "R Khushwith Kumar | Software Engineer",
    description:
      "Software Engineer at Standard Chartered building Java / Spring Boot microservices, PostgreSQL systems, and full-stack web apps.",
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="font-sans antialiased bg-[#F5F1E8] dark:bg-[#0B0C0E] text-stone-900 dark:text-zinc-100">{children}</body>
    </html>
  );
}
