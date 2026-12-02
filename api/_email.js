// Envio de e-mails transacionais (Resend). Troque por Brevo/SendGrid se preferir.
export async function enviarEmail(para, assunto, html) {
  if (!process.env.RESEND_API_KEY) return;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.EMAIL_FROM || 'Blork <pedidos@blork.online>', to: [para], subject: assunto, html })
  });
}
