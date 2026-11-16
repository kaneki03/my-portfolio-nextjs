import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import localFont from "next/font/local";
import Header from "./components/header";
import Footer from "./components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const myFont = localFont({
  src: [{ path: "../fonts/flick.ttf", weight: "400" }],
  variable: "--font-flick",
});

export const metadata = {
  title: "Gener Castillon",
  description:
    "An online portfolio website showcasing the talent and skills of Gener Castillon as an Artist and Software Developer based in Muntinlupa, Metro Manila, Philippines.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${myFont.variable} h-full antialiased`}
    >
      <body className=" bg-stone-50 font-sans">
        <div className="bg-light-brown text-center p-2 text-dark-brown text-xs">Website is currently in development mode. Please bear with me. Thank you!</div>
        {/* Header */}
        <Header />
        {/* Main Content */}
        <main>{children}</main>
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
