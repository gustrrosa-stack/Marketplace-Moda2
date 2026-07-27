"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { getProdutoById } from "@/lib/mock-data";

export default function CarrinhoPage() {
  const { itens, remover, total } = useCart();

  if (itens.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-ink/70 mb-4">Sua sacola está vazia.</p>
        <Link href="/" className="text-wine underline">
          Ver o catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-8">Sua sacola</h1>

      <div className="divide-y divide-line">
        {itens.map((item) => {
          const produto = getProdutoById(item.produtoId);
          if (!produto) return null;
          return (
            <div key={`${item.produtoId}-${item.tamanho}`} className="flex items-center gap-4 py-4">
              <div className="w-16 h-20 rounded" style={{ backgroundColor: produto.imagemCor }} />
              <div className="flex-1">
                <p className="text-ink">{produto.nome}</p>
                <p className="text-sm text-ink/50">
                  Tamanho {item.tamanho} · Qtd {item.quantidade}
                </p>
              </div>
              <p className="text-ink">R$ {(produto.preco * item.quantidade).toFixed(2).replace(".", ",")}</p>
              <button
                onClick={() => remover(item.produtoId, item.tamanho)}
                className="text-ink/40 hover:text-wine text-sm"
              >
                Remover
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between py-6 border-t border-line mt-2">
        <p className="text-ink/70">Total</p>
        <p className="text-xl text-ink">R$ {total.toFixed(2).replace(".", ",")}</p>
      </div>

      <button className="w-full bg-wine hover:bg-wine-dark text-bone py-3 rounded-full transition-colors">
        Ir para o pagamento
      </button>
      <p className="text-xs text-ink/40 text-center mt-3">
        Protótipo — o checkout com Pix/cartão será conectado na próxima fase (Mercado Pago).
      </p>
    </div>
  );
}
