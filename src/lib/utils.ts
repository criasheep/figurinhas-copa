// ============================================
// Utilitários gerais
// ============================================

import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Logger estruturado para o sistema
 */
export const logger = {
  info: (message: string, data?: Record<string, unknown>) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, data ? JSON.stringify(data) : '');
  },
  error: (message: string, error?: unknown, data?: Record<string, unknown>) => {
    console.error(
      `[ERROR] ${new Date().toISOString()} - ${message}`,
      error instanceof Error ? { message: error.message, stack: error.stack } : error,
      data ? JSON.stringify(data) : ''
    );
  },
  warn: (message: string, data?: Record<string, unknown>) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, data ? JSON.stringify(data) : '');
  },
};

/**
 * Retry com backoff exponencial
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  options: {
    maxRetries?: number;
    baseDelay?: number;
    maxDelay?: number;
    onRetry?: (error: unknown, attempt: number) => void;
  } = {}
): Promise<T> {
  const { maxRetries = 3, baseDelay = 1000, maxDelay = 10000, onRetry } = options;

  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt === maxRetries) {
        break;
      }

      const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
      logger.warn(`Tentativa ${attempt + 1}/${maxRetries} falhou. Retentando em ${delay}ms...`);
      
      if (onRetry) {
        onRetry(error, attempt + 1);
      }

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * Valida e-mail
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Formata tamanho de arquivo
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Gera um ID de referência curto para o pedido
 */
export function generateOrderRef(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'FC-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Lista de países/seleções
 */
export const COUNTRIES = [
  'Brasil', 'Argentina', 'Alemanha', 'França', 'Espanha',
  'Itália', 'Portugal', 'Inglaterra', 'Holanda', 'Bélgica',
  'Croácia', 'Uruguai', 'Colômbia', 'México', 'Estados Unidos',
  'Japão', 'Coreia do Sul', 'Austrália', 'Senegal', 'Marrocos',
  'Gana', 'Camarões', 'Nigéria', 'Egito', 'Arábia Saudita',
  'Qatar', 'Irã', 'Canadá', 'Equador', 'Chile',
  'Peru', 'Paraguai', 'Suíça', 'Dinamarca', 'Suécia',
  'Noruega', 'Polônia', 'Áustria', 'Sérvia', 'Turquia',
] as const;

/**
 * Lista de posições
 */
export const POSITIONS = [
  'Goleiro',
  'Zagueiro',
  'Lateral Direito',
  'Lateral Esquerdo',
  'Volante',
  'Meia',
  'Meia Atacante',
  'Ponta Direita',
  'Ponta Esquerda',
  'Centroavante',
  'Atacante',
] as const;
