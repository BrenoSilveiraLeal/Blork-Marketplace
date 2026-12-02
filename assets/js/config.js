/* Configuração pública do Blork.
   mpPublicKey: chave pública do Mercado Pago (TEST-... para testes, APP_USR-... em produção).
   Vazia = a prévia usa o pagamento simulado. O Access Token fica só no servidor (variável MP_ACCESS_TOKEN na Vercel). */
window.BLORK_CONFIG = {
  mpPublicKey: ''
};
