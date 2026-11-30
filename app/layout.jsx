import dynamic from "next/dynamic";
import "./globals.css";
import "@/components/ui/glass-carousel-utils/glass-carousel.css";
import "@/components/ui/GlassSurface.css";

const AureaSectioTransition = dynamic(
  () => import("@/components/ui/aurea-sectio-transition"),
  { ssr: false }
);

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#060a17" },
  ],
};

export const metadata = {
  title: "Saswat Kumar Mohanty — AI/ML, Agentic AI & Full-Stack Portfolio",
  description:
    "Portfolio of Saswat Kumar Mohanty — AI/ML Developer, Agentic AI Engineer, and Full-Stack Developer based in Bhubaneswar, Odisha, India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AureaSectioTransition />
        {children}
      </body>
    </html>
  );
}
