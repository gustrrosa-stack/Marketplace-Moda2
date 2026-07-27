import Link from "next/link";
import { Produto, getVendedorById } from "@/lib/mock-data";

export default function ProdutoCard({ produto }: { produto: Produto }) {
  const vendedor = getVendedorById(produto.vendedorId);

  return (
    <Link href={`/produtos/${produto.id}`} className="group block">
      <div
        className="relative aspect-[4/5] rounded-md mb-3 flex items-end p-4 transition-transform group-hover:-translate-y-1 bg-cover bg-center"
        style={{
          backgroundColor: produto.imagemCor,
          backgroundImage: produto.imagemUrl ? `url(${produto.imagemUrl})` : undefined,
        }}
      >
        <div className="flex gap-1.5">
          {produto.condicao === "usado" && (
            <span className="bg-bone/90 text-ink text-xs px-2 py-1 rounded-full">Peça usada</span>
          )}
          {produto.estoque <= 1 && (
            <span className="bg-bone/90 text-ink text-xs px-2 py-1 rounded-full">Última peça</span>
          )}
        </div>
        {!produto.imagemUrl && (
          <span className="absolute top-2 right-2 text-[11px] text-ink/50 bg-bone/70 px-1.5 py-0.5 rounded">
            Imagem ilustrativa
          </span>
        )}
      </div>
      <p className="text-sm text-ink">{produto.nome}</p>
      <p className="maker-signature text-wine text-base mt-0.5">por {vendedor?.nomeCriador}</p>
      <p className="text-sm text-ink/70 mt-1">R$ {produto.preco.toFixed(2).replace(".", ",")}</p>
    </Link>
  );
}
