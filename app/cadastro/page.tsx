"use client";

import { useState } from "react";

export default function CadastroPage() {
  const [tipo, setTipo] = useState<"comprador" | "vendedor">("comprador");

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="font-display text-3xl mb-6">Criar conta</h1>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setTipo("comprador")}
          className={`flex-1 py-2 rounded-full border text-sm transition-colors ${
            tipo === "comprador" ? "bg-ink text-bone border-ink" : "border-line text-ink"
          }`}
        >
          Sou comprador
        </button>
        <button
          onClick={() => setTipo("vendedor")}
          className={`flex-1 py-2 rounded-full border text-sm transition-colors ${
            tipo === "vendedor" ? "bg-ink text-bone border-ink" : "border-line text-ink"
          }`}
        >
          Quero vender minhas peças
        </button>
      </div>

      <form className="space-y-4">
        <div>
          <label className="text-sm text-ink/70 block mb-1">Nome</label>
          <input className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine" />
        </div>
        <div>
          <label className="text-sm text-ink/70 block mb-1">E-mail</label>
          <input type="email" className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine" />
        </div>
        <div>
          <label className="text-sm text-ink/70 block mb-1">Senha</label>
          <input type="password" className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine" />
        </div>

        {tipo === "vendedor" && (
          <div>
            <label className="text-sm text-ink/70 block mb-1">Nome da marca (ou seu nome mesmo)</label>
            <input className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine" />
            <p className="text-xs text-ink/40 mt-2">
              Cadastros de vendedor passam por uma aprovação manual antes de publicar produtos. Não é preciso ter
              formação em moda — só saber fazer ou ter peças de qualidade para vender.
            </p>
            <label className="flex items-start gap-2 mt-4 text-xs text-ink/60">
              <input type="checkbox" className="mt-0.5" />
              Declaro que sou responsável pela qualidade, pela descrição e pela entrega das peças que eu anunciar.
              Sei que a plataforma não se responsabiliza por disputas entre comprador e vendedor.
            </label>
          </div>
        )}

        <button type="button" className="w-full bg-wine hover:bg-wine-dark text-bone py-2.5 rounded-full transition-colors">
          Criar conta
        </button>
      </form>
    </div>
  );
}
