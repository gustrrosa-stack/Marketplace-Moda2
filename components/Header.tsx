"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { quantidadeTotal } = useCart();

  return (
    <header className="border-b border-line bg-bone/95 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight text-ink">
          Feito à Mão
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-wine transition-colors">
            Catálogo
          </Link>
          <Link href="/vendedor/painel" className="hover:text-wine transition-colors">
            Painel do criador
          </Link>
          <Link href="/login" className="hover:text-wine transition-colors">
            Entrar
          </Link>
          <Link
            href="/carrinho"
            className="relative border border-ink px-3 py-1.5 rounded-full hover:bg-ink hover:text-bone transition-colors"
          >
            Sacola
            {quantidadeTotal > 0 && (
              <span className="absolute -top-2 -right-2 bg-wine text-bone text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {quantidadeTotal}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
