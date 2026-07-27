export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto">
      <h1 className="font-display text-3xl mb-8">Entrar</h1>
      <form className="space-y-4">
        <div>
          <label className="text-sm text-ink/70 block mb-1">E-mail</label>
          <input
            type="email"
            className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
            placeholder="voce@email.com"
          />
        </div>
        <div>
          <label className="text-sm text-ink/70 block mb-1">Senha</label>
          <input
            type="password"
            className="w-full border border-line rounded-md px-3 py-2 bg-white/50 focus:outline-none focus:border-wine"
            placeholder="••••••••"
          />
        </div>
        <button
          type="button"
          className="w-full bg-ink text-bone py-2.5 rounded-full hover:bg-wine transition-colors"
        >
          Entrar
        </button>
      </form>
      <p className="text-sm text-ink/60 mt-6 text-center">
        Ainda não tem conta?{" "}
        <a href="/cadastro" className="text-wine underline">
          Cadastre-se
        </a>
      </p>
      <p className="text-xs text-ink/40 text-center mt-8">
        Protótipo — autenticação real (Supabase Auth) entra na Fase 1 do backend.
      </p>
    </div>
  );
}
