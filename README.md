# Feito à Mão — protótipo do marketplace

Protótipo funcional (Fase 1) de um marketplace para quem faz roupas de verdade — com ou sem diploma — e para
quem quer repassar peças que não usa mais. Com dados de exemplo (sem backend real ainda), já dá pra navegar,
adicionar ao carrinho e testar o painel do vendedor — tudo salvo localmente no navegador.

## O que já funciona
- Catálogo de produtos com busca visual, incluindo peças novas (autorais) e usadas (repasse)
- Página de produto com seleção de tamanho, nota do vendedor e aviso de imagem ilustrativa quando não há foto real
- Carrinho (persistido no navegador)
- Perfil público do vendedor com nota média de avaliações
- Painel do vendedor com CRUD de produtos, incluindo upload de foto real (persistido no navegador)
- Telas de login/cadastro (sem autenticação real ainda), com aviso de responsabilidade do vendedor
- Rodapé com aviso de responsabilidade: a plataforma não se responsabiliza pela qualidade das peças nem por
  disputas entre comprador e vendedor — isso é papel do sistema de avaliações

## O que ainda é só protótipo (fase 2 do roadmap)
- Login/cadastro não salva em banco de dados de verdade
- Checkout não processa pagamento (Pix/cartão via Mercado Pago)
- Frete não é calculado de verdade (Melhor Envio)
- Upload de foto funciona no navegador (localStorage), mas precisa de storage de verdade (Supabase Storage) para
  produção — hoje tem limite de 2MB por imagem e não persiste entre navegadores diferentes
- Sistema de avaliação ainda é só nota fixa de exemplo — falta o formulário real de avaliação pós-compra

## Como rodar localmente

Pré-requisito: ter o [Node.js](https://nodejs.org) instalado (versão 18 ou mais recente).

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000 no navegador.

## Como colocar online (grátis, ~10 minutos)

1. Crie uma conta em [github.com](https://github.com) (se ainda não tiver)
2. Crie um repositório novo e suba esta pasta:
   ```bash
   git init
   git add .
   git commit -m "primeira versão do protótipo"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/marketplace-moda.git
   git push -u origin main
   ```
3. Crie uma conta em [vercel.com](https://vercel.com) usando o login do GitHub
4. Clique em "Add New Project", selecione o repositório que você acabou de subir
5. Deixe as configurações padrão (a Vercel já reconhece que é um projeto Next.js) e clique em "Deploy"
6. Em poucos minutos você recebe uma URL pública (algo como `marketplace-moda.vercel.app`) que pode compartilhar com os formados em moda para testar

Toda vez que você (ou o Claude Code) subir uma alteração para o GitHub, a Vercel publica a nova versão automaticamente.

## Próximos passos (fase 2 — backend real)

Ver o documento `arquitetura-marketplace-moda.md` gerado anteriormente — seção "Fase 2": conectar Supabase
(banco de dados + autenticação + storage de imagens) e Mercado Pago (pagamento com split). Recomendo levar
este projeto para o Claude Code nesse momento, pedindo uma parte por vez (ex: "conecte a autenticação real do
Supabase nas páginas de login e cadastro, seguindo o schema da seção 3 do documento de arquitetura").
