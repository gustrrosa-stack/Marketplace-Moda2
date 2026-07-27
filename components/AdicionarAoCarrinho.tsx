"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Produto } from "@/lib/mock-data";

export default function AdicionarAoCarrinho({ produto }: { produto: Produto }) {
  const [tamanho, setTamanho] = useState(produto.tamanhos[0]);
  const [adicionado, setAdicionado] = useState(false);
  const { adicionar } = useCart();

  function handleAdicionar() {
    adicionar(produto.id, tamanho);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  }

  return (
    <div>
      <p className="text-sm text-ink/70 mb-2">Tamanho</p>
      <div className="flex gap-2 mb-6">
        {produto.tamanhos.map((t) => (
          <button
            key={t}
            onClick={() => setTamanho(t)}
            className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${
              tamanho === t ? "bg-ink text-bone border-ink" : "border-line text-ink hover:border-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <button
        onClick={handleAdicionar}
        className="w-full bg-wine hover:bg-wine-dark text-bone py-3 rounded-full transition-colors"
      >
        {adicionado ? "Adicionado à sacola" : "Adicionar à sacola"}
      </button>
    </div>
  );
}
