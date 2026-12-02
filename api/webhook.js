// Notificações do Mercado Pago: confirma Pix/boleto pagos depois e dispara os e-mails de confirmação
import { enviarEmail } from './_email.js';
export default async function handler(req, res) {
  const id = req.body?.data?.id || req.query['data.id'];
  if (!id) return res.status(200).end();
  const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, { headers: { Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}` } });
  const p = await r.json();
  if (p.status === 'approved' && p.payer?.email) {
    // TODO: marcar o pedido como pago no banco e avisar o anunciante
    await enviarEmail(p.payer.email, 'Blork · Pagamento aprovado', `<p>Seu pagamento de R$ ${p.transaction_amount} foi aprovado. Pedido ${p.external_reference}.</p>`);
  }
  res.status(200).end();
}
