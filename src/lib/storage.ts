// ============================================
// Upload e Storage de arquivos
// ============================================

import fs from 'fs';
import path from 'path';
import { logger } from './utils';
import { v4 as uuidv4 } from 'uuid';

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';
const OUTPUT_DIR = process.env.STICKER_OUTPUT_DIR || './output';

// Garantir diretórios existentes
function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Salva arquivo de upload do cliente
 */
export async function saveUploadedFile(
  file: File,
  orderId?: string
): Promise<{ filePath: string; fileName: string }> {
  ensureDir(UPLOAD_DIR);

  const ext = path.extname(file.name) || '.jpg';
  const fileName = `${orderId || uuidv4()}${ext}`;
  const filePath = path.join(UPLOAD_DIR, fileName);

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Validar tamanho (máx 10MB)
  if (buffer.length > 10 * 1024 * 1024) {
    throw new Error('Arquivo muito grande. Máximo: 10MB');
  }

  // Validar tipo
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Tipo de arquivo não suportado. Use JPG, PNG ou WebP.');
  }

  fs.writeFileSync(filePath, buffer);
  logger.info('Arquivo salvo', { filePath, size: buffer.length });

  return { filePath, fileName };
}

/**
 * Retorna o caminho para salvar a figurinha gerada
 */
export function getStickerOutputPath(orderId: string): string {
  const dir = path.join(OUTPUT_DIR, orderId);
  ensureDir(dir);
  return path.join(dir, 'sticker.png');
}

/**
 * Retorna os caminhos dos PDFs
 */
export function getPDFPaths(orderId: string): {
  singlePath: string;
  multiplePath: string;
} {
  const dir = path.join(OUTPUT_DIR, orderId);
  ensureDir(dir);
  return {
    singlePath: path.join(dir, 'figurinha-individual.pdf'),
    multiplePath: path.join(dir, 'figurinhas-a4.pdf'),
  };
}

/**
 * Retorna URL pública de um arquivo (para desenvolvimento)
 */
export function getPublicUrl(filePath: string): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const relativePath = path.relative(process.cwd(), filePath).replace(/\\/g, '/');
  return `${appUrl}/${relativePath}`;
}
