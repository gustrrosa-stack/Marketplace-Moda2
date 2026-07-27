export type Vendedor = {
  id: string;
  nomeMarca: string;
  nomeCriador: string;
  cidade: string;
  bio: string;
  notaMedia: number; // média das avaliações recebidas (1-5)
  totalAvaliacoes: number;
};

export type Produto = {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  tamanhos: string[];
  cor: string;
  tecido: string;
  preco: number;
  estoque: number;
  vendedorId: string;
  condicao: "novo" | "usado"; // peça feita pelo vendedor, ou peça usada sendo repassada
  imagemCor: string; // cor de fallback, usada quando não há foto
  imagemUrl?: string; // foto real do produto (base64), se o vendedor já subiu uma
};

export const vendedores: Vendedor[] = [
  {
    id: "v1",
    nomeMarca: "Terra Alfaiataria",
    nomeCriador: "Marina Costa",
    cidade: "Belo Horizonte, MG",
    bio: "Aprendeu a costurar ajudando a mãe, que era costureira, e hoje faz alfaiataria autoral com tecidos naturais.",
    notaMedia: 4.8,
    totalAvaliacoes: 23,
  },
  {
    id: "v2",
    nomeMarca: "Estúdio Reboque",
    nomeCriador: "Iago Ferreira",
    cidade: "Recife, PE",
    bio: "Autodidata, começou reformando as próprias roupas. Hoje faz peças autorais e upcycling de tecidos.",
    notaMedia: 4.6,
    totalAvaliacoes: 14,
  },
  {
    id: "v3",
    nomeMarca: "Ponto e Linha",
    nomeCriador: "Camila Duarte",
    cidade: "Porto Alegre, RS",
    bio: "Costura sob encomenda há anos e também repassa peças do próprio guarda-roupa que não usa mais.",
    notaMedia: 4.9,
    totalAvaliacoes: 31,
  },
];

export const produtos: Produto[] = [
  {
    id: "p1",
    nome: "Blazer Alfaiataria Terracota",
    descricao:
      "Blazer estruturado em alfaiataria, corte reto e lapela larga. Peça única, costurada à mão nos acabamentos.",
    categoria: "Blazers",
    tamanhos: ["P", "M", "G"],
    cor: "Terracota",
    tecido: "Linho e algodão",
    preco: 389.9,
    estoque: 4,
    vendedorId: "v1",
    condicao: "novo",
    imagemCor: "#B0714A",
  },
  {
    id: "p2",
    nome: "Calça Pantalona Off-White",
    descricao: "Pantalona de cintura alta com pences, caimento fluido. Feita sob medida a partir do tamanho base.",
    categoria: "Calças",
    tamanhos: ["36", "38", "40", "42"],
    cor: "Off-white",
    tecido: "Viscose",
    preco: 249.9,
    estoque: 6,
    vendedorId: "v1",
    condicao: "novo",
    imagemCor: "#E8E2D2",
  },
  {
    id: "p3",
    nome: "Jaqueta Upcycled Denim Patchwork",
    descricao:
      "Jaqueta jeans reconstruída a partir de peças descartadas, patchwork exclusivo — nenhuma peça sai igual.",
    categoria: "Jaquetas",
    tamanhos: ["Único (M/G)"],
    cor: "Azul mesclado",
    tecido: "Jeans reciclado",
    preco: 319.0,
    estoque: 1,
    vendedorId: "v2",
    condicao: "novo",
    imagemCor: "#3A5A78",
  },
  {
    id: "p4",
    nome: "Camiseta Oversized Estampa Própria",
    descricao: "Camiseta oversized 100% algodão com estampa exclusiva serigrafada à mão no estúdio.",
    categoria: "Camisetas",
    tamanhos: ["P", "M", "G", "GG"],
    cor: "Preto",
    tecido: "Algodão",
    preco: 129.0,
    estoque: 12,
    vendedorId: "v2",
    condicao: "novo",
    imagemCor: "#232320",
  },
  {
    id: "p5",
    nome: "Vestido Midi Alfaiataria Vinho",
    descricao: "Vestido midi com fechamento frontal em botões forrados e cinto de amarrar. Feito sob encomenda.",
    categoria: "Vestidos",
    tamanhos: ["P", "M", "G"],
    cor: "Vinho",
    tecido: "Crepe",
    preco: 359.9,
    estoque: 3,
    vendedorId: "v3",
    condicao: "novo",
    imagemCor: "#6B2737",
  },
  {
    id: "p6",
    nome: "Saia Midi Plissada Areia",
    descricao: "Saia midi plissada de cintura alta, forro completo. Cada plissado é feito manualmente.",
    categoria: "Saias",
    tamanhos: ["36", "38", "40"],
    cor: "Areia",
    tecido: "Poliéster texturizado",
    preco: 219.0,
    estoque: 5,
    vendedorId: "v3",
    condicao: "novo",
    imagemCor: "#C9B98F",
  },
  {
    id: "p7",
    nome: "Vestido Floral Usado — Poucas Vezes",
    descricao:
      "Vestido comprado há um ano, usado poucas vezes. Sem manchas ou rasgos, guardado em bom estado. Repasse, não é peça nova.",
    categoria: "Vestidos",
    tamanhos: ["M"],
    cor: "Floral",
    tecido: "Viscose",
    preco: 89.9,
    estoque: 1,
    vendedorId: "v3",
    condicao: "usado",
    imagemCor: "#8A9B6E",
  },
];

export function getVendedorById(id: string): Vendedor | undefined {
  return vendedores.find((v) => v.id === id);
}

export function getProdutoById(id: string): Produto | undefined {
  return produtos.find((p) => p.id === id);
}
