// Checkout transparente do Mercado Pago (Payment Brick → este endpoint → API /v1/payments)
// Variáveis na Vercel: MP_ACCESS_TOKEN, RESEND_API_KEY (e-mails), EMAIL_FROM
import { enviarEmail } from './_email.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const b = req.body || {};
  if (!process.env.MP_ACCESS_TOKEN) return res.status(500).json({ error: 'MP_ACCESS_TOKEN não configurado' });

  // A taxa do setor vem do banco (definida pelo ADM). Aqui usamos o valor enviado só como fallback.
  const taxa = Number(b.taxa_plataforma || 0);
  const pagamento = {
    transaction_amount: Number(b.transaction_amount),
    description: b.description,
    payment_method_id: b.payment_method_id,
    token: b.token,
    installments: b.installments,
    issuer_id: b.issuer_id,
    payer: b.payer || { email: b.comprador?.email },
    external_reference: `${b.anuncio}-${Date.now()}`,
    notification_url: `${process.env.SITE_URL || ''}/api/webhook`,
    metadata: { anuncio: b.anuncio, setor: b.setor, taxa }
    // Marketplace com repasse automático: usar o access token OAuth do vendedor e
    // application_fee: Number((b.transaction_amount * taxa / 100).toFixed(2))
  };
  const r = await fetch('https://api.mercadopago.com/v1/payments', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`, 'Content-Type': 'application/json', 'X-Idempotency-Key': crypto.randomUUID() },
    body: JSON.stringify(pagamento)
  });
  const p = await r.json();
  if (!r.ok) return res.status(400).json({ error: p.message || 'Pagamento recusado', detalhe: p });

  if (b.comprador?.email) {
    await enviarEmail(b.comprador.email, `Blork · Pedido ${p.status === 'approved' ? 'confirmado' : 'recebido'}`,
      `<h2>Obrigado, ${b.comprador.nome || ''}!</h2><p>${b.description}<br>Valor: R$ ${Number(b.transaction_amount).toFixed(2)}<br>Status: ${p.status}</p>`);
  }
  res.json({ id: p.id, status: p.status, pix: p.point_of_interaction?.transaction_data || null });
}
