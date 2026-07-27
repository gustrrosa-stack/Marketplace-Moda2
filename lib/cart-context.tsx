"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { produtos, Produto } from "./mock-data";

type ItemCarrinho = {
  produtoId: string;
  quantidade: number;
  tamanho: string;
};

type CartContextType = {
  itens: ItemCarrinho[];
  adicionar: (produtoId: string, tamanho: string) => void;
  remover: (produtoId: string, tamanho: string) => void;
  limpar: () => void;
  total: number;
  quantidadeTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "marketplace-moda:carrinho";

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) setItens(JSON.parse(salvo));
    } catch (e) {
      console.error("Não foi possível carregar o carrinho salvo", e);
    }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
  }, [itens, carregado]);

  function adicionar(produtoId: string, tamanho: string) {
    setItens((prev) => {
      const existente = prev.find((i) => i.produtoId === produtoId && i.tamanho === tamanho);
      if (existente) {
        return prev.map((i) =>
          i.produtoId === produtoId && i.tamanho === tamanho ? { ...i, quantidade: i.quantidade + 1 } : i
        );
      }
      return [...prev, { produtoId, tamanho, quantidade: 1 }];
    });
  }

  function remover(produtoId: string, tamanho: string) {
    setItens((prev) => prev.filter((i) => !(i.produtoId === produtoId && i.tamanho === tamanho)));
  }

  function limpar() {
    setItens([]);
  }

  const total = itens.reduce((acc, item) => {
    const produto = produtos.find((p) => p.id === item.produtoId);
    return acc + (produto ? produto.preco * item.quantidade : 0);
  }, 0);

  const quantidadeTotal = itens.reduce((acc, i) => acc + i.quantidade, 0);

  return (
    <CartContext.Provider value={{ itens, adicionar, remover, limpar, total, quantidadeTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de um CartProvider");
  return ctx;
}
