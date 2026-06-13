// ============================================
// Geração de PDF para impressão
// ============================================

import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { logger } from './utils';

const STICKER_WIDTH_CM = 6.5;
const STICKER_HEIGHT_CM = 9;
const DPI = 300;
const CM_TO_POINTS = 72 / 2.54;
const STICKER_WIDTH_PT = STICKER_WIDTH_CM * CM_TO_POINTS;
const STICKER_HEIGHT_PT = STICKER_HEIGHT_CM * CM_TO_POINTS;
const CROP_MARK_LENGTH = 10;
const CROP_MARK_OFFSET = 5;
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;

interface GeneratePDFParams {
  stickerImagePath: string;
  outputPath: string;
  playerName: string;
  country: string;
}

function drawCropMarks(doc: PDFKit.PDFDocument, x: number, y: number, w: number, h: number) {
  doc.strokeColor('#999999').lineWidth(0.5);
  // Top-left
  doc.moveTo(x - CROP_MARK_OFFSET - CROP_MARK_LENGTH, y).lineTo(x - CROP_MARK_OFFSET, y).stroke();
  doc.moveTo(x, y - CROP_MARK_OFFSET - CROP_MARK_LENGTH).lineTo(x, y - CROP_MARK_OFFSET).stroke();
  // Top-right
  doc.moveTo(x + w + CROP_MARK_OFFSET, y).lineTo(x + w + CROP_MARK_OFFSET + CROP_MARK_LENGTH, y).stroke();
  doc.moveTo(x + w, y - CROP_MARK_OFFSET - CROP_MARK_LENGTH).lineTo(x + w, y - CROP_MARK_OFFSET).stroke();
  // Bottom-left
  doc.moveTo(x - CROP_MARK_OFFSET - CROP_MARK_LENGTH, y + h).lineTo(x - CROP_MARK_OFFSET, y + h).stroke();
  doc.moveTo(x, y + h + CROP_MARK_OFFSET).lineTo(x, y + h + CROP_MARK_OFFSET + CROP_MARK_LENGTH).stroke();
  // Bottom-right
  doc.moveTo(x + w + CROP_MARK_OFFSET, y + h).lineTo(x + w + CROP_MARK_OFFSET + CROP_MARK_LENGTH, y + h).stroke();
  doc.moveTo(x + w, y + h + CROP_MARK_OFFSET).lineTo(x + w, y + h + CROP_MARK_OFFSET + CROP_MARK_LENGTH).stroke();
}

export async function generateSingleStickerPDF({ stickerImagePath, outputPath, playerName, country }: GeneratePDFParams): Promise<string> {
  logger.info('Gerando PDF individual', { playerName, outputPath });
  const pageMargin = 40;
  const pageWidth = STICKER_WIDTH_PT + (pageMargin * 2);
  const pageHeight = STICKER_HEIGHT_PT + (pageMargin * 2);

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: [pageWidth, pageHeight],
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      info: { Title: `Figurinha - ${playerName}`, Author: 'Figurinhas Copa' },
    });
    const ws = fs.createWriteStream(outputPath);
    doc.pipe(ws);
    drawCropMarks(doc, pageMargin, pageMargin, STICKER_WIDTH_PT, STICKER_HEIGHT_PT);
    doc.image(stickerImagePath, pageMargin, pageMargin, { width: STICKER_WIDTH_PT, height: STICKER_HEIGHT_PT });
    doc.fontSize(6).fillColor('#CCC').text(`${playerName} | ${country} | 6,5cm × 9cm | 300 DPI`, 0, pageHeight - 12, { align: 'center', width: pageWidth });
    doc.end();
    ws.on('finish', () => resolve(outputPath));
    ws.on('error', reject);
  });
}

export async function generateMultipleStickersPDF({ stickerImagePath, outputPath, playerName, country }: GeneratePDFParams): Promise<string> {
  logger.info('Gerando PDF A4 múltiplas figurinhas', { playerName });
  const margin = 36;
  const gap = 15;
  const aw = A4_WIDTH_PT - margin * 2;
  const ah = A4_HEIGHT_PT - margin * 2;
  const cols = Math.floor((aw + gap) / (STICKER_WIDTH_PT + gap));
  const rows = Math.floor((ah + gap) / (STICKER_HEIGHT_PT + gap));
  const gw = cols * STICKER_WIDTH_PT + (cols - 1) * gap;
  const gh = rows * STICKER_HEIGHT_PT + (rows - 1) * gap;
  const sx = (A4_WIDTH_PT - gw) / 2;
  const sy = (A4_HEIGHT_PT - gh) / 2;

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margins: { top: 0, bottom: 0, left: 0, right: 0 } });
    const ws = fs.createWriteStream(outputPath);
    doc.pipe(ws);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = sx + c * (STICKER_WIDTH_PT + gap);
        const y = sy + r * (STICKER_HEIGHT_PT + gap);
        drawCropMarks(doc, x, y, STICKER_WIDTH_PT, STICKER_HEIGHT_PT);
        doc.image(stickerImagePath, x, y, { width: STICKER_WIDTH_PT, height: STICKER_HEIGHT_PT });
      }
    }
    doc.fontSize(6).fillColor('#CCC').text(`${playerName} | ${cols * rows} figurinhas | Escala 100%`, 0, A4_HEIGHT_PT - 15, { align: 'center', width: A4_WIDTH_PT });
    doc.end();
    ws.on('finish', () => resolve(outputPath));
    ws.on('error', reject);
  });
}
