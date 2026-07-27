import { notFound } from "next/navigation";
import Link from "next/link";
import { getProdutoById, getVendedorById } from "@/lib/mock-data";
import AdicionarAoCarrinho from "@/components/AdicionarAoCarrinho";

export default function ProdutoPage({ params }: { params: { id: string } }) {
  const produto = getProdutoById(params.id);
  if (!produto) notFound();

  const vendedor = getVendedorById(produto.vendedorId);

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="relative">
        <div
          className="aspect-[4/5] rounded-md bg-cover bg-center"
          style={{
            backgroundColor: produto.imagemCor,
            backgroundImage: produto.imagemUrl ? `url(${produto.imagemUrl})` : undefined,
          }}
        />
        {!produto.imagemUrl && (
          <span className="absolute top-3 right-3 text-[11px] text-ink/50 bg-bone/70 px-1.5 py-0.5 rounded">
            Imagem ilustrativa
          </span>
        )}
      </div>

      <div>
        {produto.condicao === "usado" && (
          <span className="inline-block text-xs border border-line px-2 py-1 rounded-full mb-2 text-ink/70">
            Peça usada, repasse
          </span>
        )}
        <h1 className="font-display text-3xl text-ink mb-1">{produto.nome}</h1>
        {vendedor && (
          <Link href={`/vendedores/${vendedor.id}`} className="block mb-4">
            <span className="maker-signature text-wine text-lg">
              por {vendedor.nomeCriador} — {vendedor.nomeMarca}
            </span>
            <span className="text-xs text-ink/50 ml-2">
              ★ {vendedor.notaMedia.toFixed(1)} ({vendedor.totalAvaliacoes} avaliações)
            </span>
          </Link>
        )}
        <p className="text-2xl text-ink mb-6">R$ {produto.preco.toFixed(2).replace(".", ",")}</p>
        <p className="text-ink/70 mb-6 leading-relaxed">{produto.descricao}</p>

        <dl className="grid grid-cols-2 gap-y-2 text-sm mb-8 text-ink/70">
          <dt>Tecido</dt>
          <dd className="text-ink">{produto.tecido}</dd>
          <dt>Cor</dt>
          <dd className="text-ink">{produto.cor}</dd>
          <dt>Estoque</dt>
          <dd className="text-ink">{produto.estoque} unidades</dd>
        </dl>

        <AdicionarAoCarrinho produto={produto} />

        {vendedor && (
          <div className="mt-10 pt-6 border-t border-line">
            <p className="text-sm text-ink/70 leading-relaxed">{vendedor.bio}</p>
            <p className="text-xs text-ink/50 mt-2">{vendedor.cidade}</p>
          </div>
        )}

        <p className="text-xs text-ink/40 mt-6">
          A qualidade e a descrição desta peça são de responsabilidade de quem vende. Avalie após receber para
          ajudar outros compradores.
        </p>
      </div>
    </div>
  );
}
