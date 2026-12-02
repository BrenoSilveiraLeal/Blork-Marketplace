# Blork

Marketplace com 3 setores (alimentação, autônomos e temporada) com checkout transparente do Mercado Pago (99Freelas · projeto 801001).

Páginas: home com busca, anúncio (temporada com calendário e cálculo de noites; comida e serviços com carrinho), checkout (Payment Brick do Mercado Pago quando há chave pública em assets/js/config.js), painel do anunciante (vendas, pedidos, novo anúncio com cálculo da taxa) e admin (aprovação de anúncios e taxa por setor). Funções: api/process_payment.js (MP_ACCESS_TOKEN), api/webhook.js e e-mails automáticos (RESEND_API_KEY, EMAIL_FROM). Na prévia os dados ficam no navegador; a versão final usa banco de dados e login.

## Tecnologia
- HTML, CSS e JavaScript, sem build: publica direto na Vercel (Framework: Other).
- Animações: GSAP + ScrollTrigger e rolagem suave com Lenis (arquivos locais em `assets/js`).
- Fontes locais em `assets/fonts` (carregam rápido e sem depender do Google Fonts).
- Mobile first, sem rolagem horizontal (testado em 360 px, 390 px e 1366 px) e respeita `prefers-reduced-motion`.

## Publicar
1. Na Vercel: **Add New › Project › Import** este repositório.
2. Framework Preset: **Other**. Sem comando de build.
3. Deploy.

> Prévia de layout feita por Breno Silveira Leal. Textos, fotos (Unsplash) e números são ilustrativos e serão trocados pelo conteúdo real do cliente.
