import { Manrope, Libre_Caslon_Text } from "next/font/google";
import "../globals.css";
import Header from "./components/header";
import Footer from "./components/footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"]
});

const libreCaslonText = Libre_Caslon_Text({
  variable: "--font-libre-caslon-text",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"]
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
      className={`${manrope.variable} ${libreCaslonText.variable} h-screen antialiased`}
    >
      <body className=" bg-stone-950">
        {/* Header */}
        <Header />
        {/* Main Content */}
       <main className="px-6 md:px-16 py-16 space-y-32 min-h-screen">{children}</main>
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
