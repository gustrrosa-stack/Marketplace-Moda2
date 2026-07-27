import { notFound } from "next/navigation";
import { getVendedorById, produtos } from "@/lib/mock-data";
import ProdutoCard from "@/components/ProdutoCard";

export default function VendedorPage({ params }: { params: { id: string } }) {
  const vendedor = getVendedorById(params.id);
  if (!vendedor) notFound();

  const produtosDoVendedor = produtos.filter((p) => p.vendedorId === vendedor.id);

  return (
    <div>
      <div className="max-w-xl mb-12">
        <p className="maker-signature text-wine text-3xl mb-1">{vendedor.nomeCriador}</p>
        <p className="text-ink text-lg mb-3">{vendedor.nomeMarca}</p>
        <p className="text-ink/70 leading-relaxed mb-2">{vendedor.bio}</p>
        <p className="text-sm text-ink/50 mb-1">{vendedor.cidade}</p>
        <p className="text-sm text-ink/70">
          ★ {vendedor.notaMedia.toFixed(1)} · {vendedor.totalAvaliacoes} avaliações de compradores
        </p>
      </div>

      <h2 className="text-lg text-ink mb-4">Peças de {vendedor.nomeCriador}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
        {produtosDoVendedor.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>

      <p className="text-xs text-ink/40 mt-10 max-w-xl">
        As avaliações são feitas por quem já comprou de {vendedor.nomeCriador}. A qualidade das peças e o
        cumprimento do prazo de entrega são de responsabilidade do vendedor.
      </p>
    </div>
  );
}
