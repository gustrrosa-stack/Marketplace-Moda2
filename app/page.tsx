import { produtos } from "@/lib/mock-data";
import ProdutoCard from "@/components/ProdutoCard";

export default function CatalogoPage() {
  return (
    <div>
      <section className="mb-12 max-w-2xl">
        <h1 className="font-display text-4xl leading-tight text-ink mb-4">
          Roupa com nome e história de quem vendeu.
        </h1>
        <p className="text-ink/70 text-base">
          Aqui você encontra peças autorais feitas por quem sabe costurar de verdade — com ou sem diploma — e
          também peças usadas, repassadas por quem não usa mais. Sem intermediário escondendo quem está por
          trás da roupa.
        </p>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
        {produtos.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
    </div>
  );
}
