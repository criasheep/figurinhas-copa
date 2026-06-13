// ============================================
// Integração com Cakto - Pagamentos
// ============================================

import { logger } from './utils';

interface CreateCheckoutParams {
  orderId: string;
  customerEmail: string;
  customerName: string;
  amount?: number; // em centavos
}

interface CaktoCheckoutResponse {
  checkoutUrl: string;
  paymentId: string;
}

/**
 * Cria um checkout na Cakto vinculado ao pedido
 */
export async function createCaktoCheckout({
  orderId,
  customerEmail,
  customerName,
  amount = 2990, // R$ 29,90 padrão
}: CreateCheckoutParams): Promise<CaktoCheckoutResponse> {
  const apiKey = process.env.CAKTO_API_KEY;
  const productId = process.env.CAKTO_PRODUCT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!apiKey || !productId) {
    throw new Error('Configuração da Cakto ausente. Verifique CAKTO_API_KEY e CAKTO_PRODUCT_ID.');
  }

  logger.info('Criando checkout Cakto', { orderId, customerEmail });

  try {
    // A integração com a Cakto pode variar conforme a API disponível.
    // Abaixo um exemplo de estrutura de requisição.
    // Ajuste conforme a documentação oficial da Cakto.
    
    const response = await fetch(`${process.env.CAKTO_CHECKOUT_URL}/api/v1/checkouts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        product_id: productId,
        customer: {
          email: customerEmail,
          name: customerName,
        },
        metadata: {
          order_id: orderId,
        },
        amount,
        success_url: `${appUrl}/sucesso?order=${orderId}`,
        cancel_url: `${appUrl}?cancelled=true`,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      logger.error('Erro ao criar checkout Cakto', new Error(errorData), { orderId });
      throw new Error(`Cakto API error: ${response.status} - ${errorData}`);
    }

    const data = await response.json();

    logger.info('Checkout Cakto criado com sucesso', {
      orderId,
      paymentId: data.id || data.payment_id,
    });

    return {
      checkoutUrl: data.checkout_url || data.url,
      paymentId: data.id || data.payment_id,
    };
  } catch (error) {
    logger.error('Falha ao criar checkout Cakto', error, { orderId });
    throw error;
  }
}

/**
 * Valida a assinatura do webhook da Cakto
 */
export function validateCaktoWebhook(
  payload: string,
  signature: string
): boolean {
  const secret = process.env.CAKTO_WEBHOOK_SECRET;

  if (!secret) {
    logger.error('CAKTO_WEBHOOK_SECRET não configurado');
    return false;
  }

  try {
    // Implementação de validação HMAC
    // Ajuste conforme a documentação da Cakto
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    if (!isValid) {
      logger.warn('Assinatura de webhook inválida');
    }

    return isValid;
  } catch (error) {
    logger.error('Erro ao validar webhook Cakto', error);
    return false;
  }
}

/**
 * Interface do payload do webhook da Cakto
 */
export interface CaktoWebhookPayload {
  event: string;
  data: {
    id: string;
    status: string;
    metadata?: {
      order_id?: string;
    };
    customer?: {
      email?: string;
      name?: string;
    };
    amount?: number;
    paid_at?: string;
  };
}
