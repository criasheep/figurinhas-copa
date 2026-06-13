// ============================================
// API: Upload de foto do jogador
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { saveUploadedFile, getPublicUrl } from '@/lib/storage';
import { logger } from '@/lib/utils';

export const config = {
  api: { bodyParser: false },
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('photo') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'Nenhuma foto enviada' },
        { status: 400 }
      );
    }

    // Validar tipo
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Tipo de arquivo não suportado. Use JPG, PNG ou WebP.' },
        { status: 400 }
      );
    }

    // Validar tamanho (10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Arquivo muito grande. Máximo: 10MB.' },
        { status: 400 }
      );
    }

    const { filePath, fileName } = await saveUploadedFile(file);
    const publicUrl = getPublicUrl(filePath);

    logger.info('Upload realizado', { fileName, size: file.size });

    return NextResponse.json({
      success: true,
      filePath,
      fileName,
      url: publicUrl,
    });
  } catch (error) {
    logger.error('Erro no upload', error);
    return NextResponse.json(
      { error: 'Erro ao processar upload' },
      { status: 500 }
    );
  }
}
