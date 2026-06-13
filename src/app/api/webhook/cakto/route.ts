// ============================================
// API: Webhook Cakto - Confirmação de pagamento
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { validateCaktoWebhook, type CaktoWebhookPayload } from '@/lib/cakto';
import { generateStickerWithPhoto } from '@/lib/openai';
import { generateSingleStickerPDF, generateMultipleStickersPDF } from '@/lib/pdf';
import { sendStickerEmail } from '@/lib/email';
import { getStickerOutputPath, getPDFPaths } from '@/lib/storage';
import { logger } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get('x-cakto-signature') || '';

    // Validar assinatura do webhook
    if (process.env.NODE_ENV === 'production') {
      const isValid = validateCaktoWebhook(rawBody, signature);
      if (!isValid) {
        logger.warn('Webhook com assinatura inválida rejeitado');
        return NextResponse.json({ error: 'Assinatura inválida' }, { status: 401 });
      }
    }

    const payload: CaktoWebhookPayload = JSON.parse(rawBody);
    logger.info('Webhook recebido', { event: payload.event, paymentId: payload.data?.id });

    // Processar apenas eventos de pagamento confirmado
    if (payload.event !== 'payment.approved' && payload.event !== 'payment.confirmed') {
      return NextResponse.json({ received: true, processed: false });
    }

    const orderId = payload.data?.metadata?.order_id;
    if (!orderId) {
      logger.error('Webhook sem order_id nos metadata');
      return NextResponse.json({ error: 'order_id não encontrado' }, { status: 400 });
    }

    // Buscar pedido
    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) {
      logger.error('Pedido não encontrado', { orderId });
      return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 });
    }

    if (order.status === 'COMPLETED') {
      logger.info('Pedido já processado', { orderId });
      return NextResponse.json({ received: true, alreadyProcessed: true });
    }

    // Atualizar status para PAID
    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'PAID',
        caktoPaymentId: payload.data.id,
        paidAt: new Date(),
      },
    });

    // Disparar geração em background (não bloquear resposta do webhook)
    processOrder(orderId).catch((error) => {
      logger.error('Erro no processamento do pedido', error, { orderId });
    });

    return NextResponse.json({ received: true, orderId });
  } catch (error) {
    logger.error('Erro no webhook', error);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}

/**
 * Processa o pedido: gera figurinha, PDF e envia e-mail
 */
async function processOrder(orderId: string) {
  logger.info('Iniciando processamento do pedido', { orderId });

  try {
    // Atualizar status
    await prisma.order.update({
      where: { id: orderId },
      data: { status: 'GENERATING' },
    });

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error('Pedido não encontrado');

    // 1. Gerar figurinha com IA
    const stickerPath = getStickerOutputPath(orderId);
    await generateStickerWithPhoto({
      playerName: order.playerName,
      shirtNumber: order.shirtNumber,
      country: order.country,
      position: order.position || undefined,
      playerPhotoPath: order.photoPath || order.photoUrl,
      outputPath: stickerPath,
    });

    // 2. Gerar PDFs
    const { singlePath, multiplePath } = getPDFPaths(orderId);

    await generateSingleStickerPDF({
      stickerImagePath: stickerPath,
      outputPath: singlePath,
      playerName: order.playerName,
      country: order.country,
    });

    await generateMultipleStickersPDF({
      stickerImagePath: stickerPath,
      outputPath: multiplePath,
      playerName: order.playerName,
      country: order.country,
    });

    // 3. Enviar e-mail
    await sendStickerEmail({
      to: order.email,
      playerName: order.playerName,
      country: order.country,
      pdfSinglePath: singlePath,
      pdfMultiplePath: multiplePath,
    });

    // 4. Atualizar pedido como concluído
    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'COMPLETED',
        stickerPath,
        pdfSinglePath: singlePath,
        pdfMultiplePath: multiplePath,
        emailSent: true,
        emailSentAt: new Date(),
        completedAt: new Date(),
      },
    });

    logger.info('Pedido processado com sucesso!', { orderId });
  } catch (error) {
    logger.error('Falha no processamento', error, { orderId });

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    const retryCount = (order?.retryCount || 0) + 1;

    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: retryCount >= (order?.maxRetries || 3) ? 'FAILED' : 'PAID',
        errorMessage: error instanceof Error ? error.message : 'Erro desconhecido',
        retryCount,
      },
    });

    // Retry automático se ainda houver tentativas
    if (retryCount < (order?.maxRetries || 3)) {
      const delay = Math.pow(2, retryCount) * 5000;
      logger.info(`Retry agendado em ${delay}ms`, { orderId, retryCount });
      setTimeout(() => processOrder(orderId), delay);
    }
  }
}
