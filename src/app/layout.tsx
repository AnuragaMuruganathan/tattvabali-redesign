import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Interactions } from "@/components/Interactions";
import { MotionPrefs } from "@/components/MotionPrefs";
import "lenis/dist/lenis.css";
import "./globals.css";

// Marcellus: the closest match to the flared "TATTVA BALI" wordmark in the logo. One family across the site.
const logoFont = localFont({
  src: "../fonts/Marcellus-Regular.ttf",
  variable: "--font-logo",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tattvabali.com"),
  title: {
    default: "Tattva Bali | Yoga & Wellness Retreats in Ubud and Uluwatu",
    template: "%s | Tattva Bali",
  },
  description:
    "Luxury yoga and wellness retreats in Bali: a riverside retreat in Ubud and a surf and yoga retreat in Uluwatu.",
  openGraph: { images: ["/img/ubud-yoga-retreat-wellness.webp"] },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={logoFont.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <Interactions />
        <MotionPrefs>
          <Header />
          {children}
          <Footer />
        </MotionPrefs>
      </body>
    </html>
  );
}
