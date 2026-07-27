"use client";

import { useEffect, useState } from "react";
import { produtos as produtosBase, Produto } from "@/lib/mock-data";

const STORAGE_KEY = "marketplace-moda:produtos-vendedor";
const VENDEDOR_ID_DEMO = "v1";

type NovoProduto = {
  nome: string;
  preco: string;
  categoria: string;
  estoque: string;
  imagemUrl: string;
  condicao: "novo" | "usado";
};

export default function PainelVendedorPage() {
  const [meusProdutos, setMeusProdutos] = useState<Produto[]>([]);
  const [form, setForm] = useState<NovoProduto>({
    nome: "",
    preco: "",
    categoria: "",
    estoque: "",
    imagemUrl: "",
    condicao: "novo",
  });
  const [enviandoFoto, setEnviandoFoto] = useState(false);

  function handleFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;

    if (arquivo.size > 2 * 1024 * 1024) {
      alert("Essa foto é maior que 2MB. Escolha uma imagem menor — isso é uma limitação temporária do protótipo.");
      return;
    }

    setEnviandoFoto(true);
    const leitor = new FileReader();
    leitor.onload = () => {
      setForm((f) => ({ ...f, imagemUrl: leitor.result as string }));
      setEnviandoFoto(false);
    };
    leitor.readAsDataURL(arquivo);
  }

  useEffect(() => {
    const salvos = localStorage.getItem(STORAGE_KEY);
    const extras: Produto[] = salvos ? JSON.parse(salvos) : [];
    const base = produtosBase.filter((p) => p.vendedorId === VENDEDOR_ID_DEMO);
    setMeusProdutos([...base, ...extras]);
  }, []);

  function salvarExtras(lista: Produto[]) {
    const base = produtosBase.filter((p) => p.vendedorId === VENDEDOR_ID_DEMO);
    const extras = lista.filter((p) => !base.some((b) => b.id === p.id));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(extras));
  }

  function adicionarProduto() {
    if (!form.nome || !form.preco) return;
    const novo: Produto = {
      id: `local-${Date.now()}`,
      nome: form.nome,
      descricao: "",
      categoria: form.categoria || "Geral",
      tamanhos: ["Único"],
      cor: "",
      tecido: "",
      preco: parseFloat(form.preco.replace(",", ".")) || 0,
      estoque: parseInt(form.estoque) || 1,
      vendedorId: VENDEDOR_ID_DEMO,
      condicao: form.condicao,
      imagemCor: "#B08D57",
      imagemUrl: form.imagemUrl || undefined,
    };
    const nova = [...meusProdutos, novo];
    setMeusProdutos(nova);
    salvarExtras(nova);
    setForm({ nome: "", preco: "", categoria: "", estoque: "", imagemUrl: "", condicao: "novo" });
  }

  function removerProduto(id: string) {
    const nova = meusProdutos.filter((p) => p.id !== id);
    setMeusProdutos(nova);
    salvarExtras(nova);
  }

  return (
    <div>
      <h1 className="font-display text-3xl mb-2">Painel do criador</h1>
      <p className="text-ink/60 text-sm mb-8">
        Protótipo com dados de exemplo (vendedor "Terra Alfaiataria"). No backend real, cada vendedor terá seu
        próprio login.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-lg text-ink mb-4">Meus produtos ({meusProdutos.length})</h2>
          <div className="divide-y divide-line border border-line rounded-md">
            {meusProdutos.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3">
                <div
                  className="w-10 h-12 rounded bg-cover bg-center"
                  style={{
                    backgroundColor: p.imagemCor,
                    backgroundImage: p.imagemUrl ? `url(${p.imagemUrl})` : undefined,
                  }}
                />
                <div className="flex-1">
                  <p className="text-sm text-ink">{p.nome}</p>
                  <p className="text-xs text-ink/50">
                    R$ {p.preco.toFixed(2).replace(".", ",")} · {p.estoque} em estoque
                  </p>
                </div>
                <button onClick={() => removerProduto(p.id)} className="text-xs text-ink/40 hover:text-wine">
                  Remover
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg text-ink mb-4">Novo produto</h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-ink/70 block mb-1">Foto do produto</label>
              <div className="flex items-center gap-3">
                <div
                  className="w-16 h-20 rounded border border-line bg-cover bg-center flex-shrink-0"
                  style={{
                    backgroundColor: "#EDE8DB",
                    backgroundImage: form.imagemUrl ? `url(${form.imagemUrl})` : undefined,
                  }}
                />
                <label className="text-sm border border-line rounded-full px-4 py-2 cursor-pointer hover:border-ink transition-colors">
                  {enviandoFoto ? "Carregando..." : form.imagemUrl ? "Trocar foto" : "Escolher foto"}
                  <input type="file" accept="image/*" onChange={handleFoto} className="hidden" />
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm text-ink/70 block mb-1">Tipo da peça</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, condicao: "novo" })}
                  className={`flex-1 py-2 rounded-full border text-sm transition-colors ${
                    form.condicao === "novo" ? "bg-ink text-bone border-ink" : "border-line text-ink"
                  }`}
                >
                  Peça feita por mim
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, condicao: "usado" })}
                  className={`flex-1 py-2 rounded-full border text-sm transition-colors ${
                    form.condicao === "usado" ? "bg-ink text-bone border-ink" : "border-line text-ink"
                  }`}
                >
                  Peça usada, repasse
                </button>
              </div>
            </div>
            <input
              placeholder="Nome do produto"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Preço (ex: 189,90)"
                value={form.preco}
                onChange={(e) => setForm({ ...form, preco: e.target.value })}
                className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
              />
              <input
                placeholder="Estoque"
                value={form.estoque}
                onChange={(e) => setForm({ ...form, estoque: e.target.value })}
                className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
              />
            </div>
            <input
              placeholder="Categoria (ex: Vestidos)"
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
            />
            <button
              onClick={adicionarProduto}
              className="w-full bg-wine hover:bg-wine-dark text-bone py-2.5 rounded-full transition-colors"
            >
              Publicar produto
            </button>
            <p className="text-xs text-ink/40">
              Ao publicar, você confirma que a peça existe, está no estado descrito e que as informações são
              verdadeiras. Você é responsável pela qualidade e pela entrega do que vender.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
