// ============================================
// API: Criar pedido
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { createCaktoCheckout } from '@/lib/cakto';
import { logger, isValidEmail } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { playerName, email, shirtNumber, country, position, photoPath, photoUrl } = body;

    // Validações
    if (!playerName || !email || !shirtNumber || !country || !photoPath) {
      return NextResponse.json(
        { error: 'Campos obrigatórios: playerName, email, shirtNumber, country, photoPath' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'E-mail inválido' },
        { status: 400 }
      );
    }

    if (shirtNumber < 1 || shirtNumber > 99) {
      return NextResponse.json(
        { error: 'Número da camisa deve ser entre 1 e 99' },
        { status: 400 }
      );
    }

    // Criar pedido no banco
    const order = await prisma.order.create({
      data: {
        playerName,
        email,
        shirtNumber: parseInt(shirtNumber),
        country,
        position: position || null,
        photoUrl: photoUrl || photoPath,
        photoPath,
        status: 'PENDING',
      },
    });

    logger.info('Pedido criado', { orderId: order.id, playerName, email });

    // Criar checkout na Cakto
    try {
      const checkout = await createCaktoCheckout({
        orderId: order.id,
        customerEmail: email,
        customerName: playerName,
      });

      // Atualizar pedido com dados do checkout
      await prisma.order.update({
        where: { id: order.id },
        data: {
          caktoPaymentId: checkout.paymentId,
          caktoCheckoutUrl: checkout.checkoutUrl,
        },
      });

      logger.info('Checkout criado', { orderId: order.id, checkoutUrl: checkout.checkoutUrl });

      return NextResponse.json({
        success: true,
        orderId: order.id,
        checkoutUrl: checkout.checkoutUrl,
      });
    } catch (caktoError) {
      // Se Cakto falhar, retornar o pedido criado sem checkout
      // (útil para desenvolvimento)
      logger.error('Erro ao criar checkout Cakto', caktoError, { orderId: order.id });

      return NextResponse.json({
        success: true,
        orderId: order.id,
        checkoutUrl: null,
        warning: 'Checkout Cakto indisponível. Pedido salvo.',
      });
    }
  } catch (error) {
    logger.error('Erro ao criar pedido', error);
    return NextResponse.json(
      { error: 'Erro interno ao criar pedido' },
      { status: 500 }
    );
  }
}
