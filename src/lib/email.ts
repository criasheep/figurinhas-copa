// ============================================
// Envio de e-mails via Resend
// ============================================

import { Resend } from 'resend';
import { logger, withRetry } from './utils';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendStickerEmailParams {
  to: string;
  playerName: string;
  country: string;
  pdfSinglePath: string;
  pdfMultiplePath: string;
}

export async function sendStickerEmail({
  to,
  playerName,
  country,
  pdfSinglePath,
  pdfMultiplePath,
}: SendStickerEmailParams): Promise<void> {
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'figurinhas@seudominio.com';
  
  logger.info('Enviando e-mail com figurinha', { to, playerName });

  const fs = require('fs');
  const attachments = [];

  if (fs.existsSync(pdfSinglePath)) {
    attachments.push({
      filename: `figurinha-${playerName.replace(/\s+/g, '-').toLowerCase()}.pdf`,
      content: fs.readFileSync(pdfSinglePath),
    });
  }

  if (fs.existsSync(pdfMultiplePath)) {
    attachments.push({
      filename: `figurinhas-a4-${playerName.replace(/\s+/g, '-').toLowerCase()}.pdf`,
      content: fs.readFileSync(pdfMultiplePath),
    });
  }

  await withRetry(
    async () => {
      const { data, error } = await resend.emails.send({
        from: `Figurinhas Copa <${fromEmail}>`,
        to: [to],
        subject: `⚽ Sua figurinha está pronta, ${playerName}! 🏆`,
        html: buildEmailHTML(playerName, country),
        attachments,
      });

      if (error) {
        throw new Error(`Resend error: ${JSON.stringify(error)}`);
      }

      logger.info('E-mail enviado com sucesso', { to, emailId: data?.id });
    },
    { maxRetries: 3, baseDelay: 2000 }
  );
}

function buildEmailHTML(playerName: string, country: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0a0e1a;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:linear-gradient(135deg,#1a1f3a 0%,#0d1117 100%);border-radius:16px;overflow:hidden;margin-top:20px;margin-bottom:20px;">
    <div style="background:linear-gradient(90deg,#d4af37 0%,#f4d03f 50%,#d4af37 100%);padding:30px;text-align:center;">
      <h1 style="margin:0;color:#1a1f3a;font-size:28px;font-weight:800;">⚽ FIGURINHAS COPA</h1>
      <p style="margin:5px 0 0;color:#1a1f3a;font-size:14px;font-weight:600;">Sua figurinha personalizada</p>
    </div>
    <div style="padding:40px 30px;text-align:center;">
      <h2 style="color:#f4d03f;font-size:24px;margin:0 0 10px;">Parabéns, ${playerName}! 🎉</h2>
      <p style="color:#8b95b0;font-size:16px;line-height:1.6;margin:0 0 30px;">
        Sua figurinha personalizada da seleção de <strong style="color:#f4d03f;">${country}</strong> está pronta!
      </p>
      <div style="background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.3);border-radius:12px;padding:20px;margin:0 0 30px;">
        <p style="color:#d4af37;font-size:14px;margin:0 0 10px;">📎 Arquivos em anexo:</p>
        <p style="color:#8b95b0;font-size:13px;margin:0;">
          📄 <strong>Figurinha individual</strong> - pronta para recortar<br>
          📄 <strong>Folha A4</strong> - múltiplas cópias para imprimir
        </p>
      </div>
      <div style="background:rgba(255,255,255,0.05);border-radius:12px;padding:20px;margin:0 0 20px;">
        <h3 style="color:#f4d03f;font-size:16px;margin:0 0 10px;">📋 Dicas de impressão:</h3>
        <ul style="color:#8b95b0;font-size:13px;text-align:left;line-height:1.8;margin:0;padding-left:20px;">
          <li>Imprima em <strong style="color:white;">escala 100%</strong></li>
          <li>Use papel fotográfico ou couché para melhor resultado</li>
          <li>Recorte seguindo as marcas de corte</li>
          <li>Dimensão: <strong style="color:white;">6,5cm × 9cm</strong></li>
        </ul>
      </div>
    </div>
    <div style="background:rgba(0,0,0,0.3);padding:20px;text-align:center;">
      <p style="color:#555;font-size:12px;margin:0;">© 2024 Figurinhas Copa. Todos os direitos reservados.</p>
    </div>
  </div>
</body>
</html>`;
}
