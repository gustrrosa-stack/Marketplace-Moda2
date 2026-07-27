import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Feito à Mão — moda autoral de formados em moda",
  description: "Marketplace de peças autorais feitas por profissionais recém-formados em moda.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${fraunces.variable} ${inter.variable} font-sans`}>
        <CartProvider>
          <Header />
          <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
