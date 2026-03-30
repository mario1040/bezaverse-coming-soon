import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/main.css";
import ThemeProvider from "../components/ThemeProvider";
import ThemeToggle from "../components/ThemeToggle";

const inter = localFont({
  src: [
    { path: "../public/fonts/Inter/InterVariable.woff2", weight: "100 900", style: "normal" },
    { path: "../public/fonts/Inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--inter",
  display: "swap",
});

const appleGaramond = localFont({
  src: [
    { path: "../public/fonts/AppleGaramond/AppleGaramond.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/AppleGaramond/AppleGaramond-Italic.woff2", weight: "400", style: "italic" },
    { path: "../public/fonts/AppleGaramond/AppleGaramond-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/AppleGaramond/AppleGaramond-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "../public/fonts/AppleGaramond/AppleGaramond-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/AppleGaramond/AppleGaramond-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--apple-garamond",
});

// هنا السحر بتاع الـ SEO بيبدأ
export const metadata: Metadata = {
  metadataBase: new URL("https://bezaverse.com"), // أساسي عشان الينكات تشتغل صح
  title: {
    default: "Bezaverse | AI & Digital Solutions Agency",
    template: "%s | Bezaverse", // أي صفحة فرعية هتاخد الفورمة دي
  },
  description: "Bezaverse is a premier digital agency crafting unique AI-driven digital experiences, modern web development, and strategic digital marketing solutions.",
  keywords: [
    "Bezaverse",
    "Bezaverse official website",
    "Bezaverse digital agency",
    "AI digital solutions",
    "Web development agency",
    "Digital marketing Bezaverse",
    "Mario Moris Bezaverse", // ربط اسمك بالبراند بيقوي الموثوقية
  ],
  alternates: {
    canonical: "/", // بيمنع تكرار المحتوى في جوجل
  },
  openGraph: {
    title: "Bezaverse | AI & Digital Solutions",
    description: "Crafting unique digital experiences and innovative solutions. Step into the Bezaverse.",
    url: "https://bezaverse.com",
    siteName: "Bezaverse",
    images: [
      {
        url: "/og-image.jpg", // لازم تصمم صورة وتحطها في فولدر public بالاسم ده
        width: 1200,
        height: 630,
        alt: "Bezaverse Official Brand Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bezaverse | Premium Digital Solutions",
    description: "Crafting unique AI-driven digital experiences. Stay tuned for the Bezaverse launch.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "ضع_كود_التحقق_هنا", // هنحتاجه لما نربط بالـ Search Console
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body suppressHydrationWarning className={`${inter.variable} ${appleGaramond.variable}`}>
        <ThemeProvider>
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}