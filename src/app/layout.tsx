import type { Metadata, Viewport } from "next";
import "./globals.scss";
import LenisProvider from "@/components/ui/LenisProvider";

export const viewport: Viewport = {
  themeColor: "#05070b",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://aditrisaxena.dev'),
  title: "Aditri Saxena — Beyond the Signal",
  description:
    "Aditri Saxena is a Computer Science undergraduate specializing in Data Science and Machine Learning, building with data, Python, SQL and AI.",
  keywords: ["Aditri Saxena", "data analytics", "Python", "SQL", "machine learning", "artificial intelligence", "portfolio"],
  authors: [{ name: "Aditri Saxena" }],
  openGraph: {
    title: "Aditri Saxena — Beyond the Signal",
    description: "A story of data, intelligence and human creativity.",
    type: "website",
    images: [{ url: "/images/aditri-portrait.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditri Saxena — Beyond the Signal",
    description: "A story of data, intelligence and human creativity.",
  },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('aditri-portfolio-theme');
                  if (saved !== 'original' && saved !== 'beige') {
                    saved = 'beige';
                  }
                  document.documentElement.setAttribute('data-theme', saved);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <LenisProvider />
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
