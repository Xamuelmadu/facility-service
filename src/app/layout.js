import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Nexara | Facility & Property Services",
    template: "%s | Nexara",
  },
  description:
    "Nexara provides professional facility and property services, including industrial and domestic cleaning, commercial grounds maintenance, fumigation, and pest control.",
  applicationName: "Nexara",
  authors: [{ name: "Nexara" }],
  keywords: [
    "Nexara",
    "facility management",
    "property services",
    "industrial cleaning",
    "domestic cleaning",
    "grounds maintenance",
    "fumigation",
    "pest control",
  ],
  openGraph: {
    title: "Nexara | Facility & Property Services",
    description:
      "Professional cleaning, grounds maintenance, fumigation, and pest control services for facilities and properties.",
    siteName: "Nexara",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}