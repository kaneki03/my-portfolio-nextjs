import { Manrope, Libre_Caslon_Text } from "next/font/google";
import "../globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const libreCaslonText = Libre_Caslon_Text({
  variable: "--font-libre-caslon-text",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Admin | Gener Castillon",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${libreCaslonText.variable} antialiased`}>
      <body className="bg-stone-950 text-stone-50 min-h-screen">{children}</body>
    </html>
  );
}