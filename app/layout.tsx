import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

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
      "Software Engineer at Standard Chartered building Java 17 / Spring Boot microservices, PostgreSQL systems, and full-stack web apps.",
    url: siteUrl,
    siteName: "Khushwith.dev",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "R Khushwith Kumar | Software Engineer",
    description:
      "Software Engineer at Standard Chartered building Java 17 / Spring Boot microservices, PostgreSQL systems, and full-stack web apps.",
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
    <html lang="en" suppressHydrationWarning>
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
      <body className={inter.className}>{children}</body>
    </html>
  );
}
