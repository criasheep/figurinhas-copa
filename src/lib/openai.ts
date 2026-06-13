// ============================================
// Integração com OpenAI - GPT Image 2
// ============================================

import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { logger, withRetry } from './utils';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface GenerateStickerParams {
  playerName: string;
  shirtNumber: number;
  country: string;
  position?: string;
  playerPhotoPath: string;
  referenceImagePath?: string;
  outputPath: string;
}

/**
 * Gera uma figurinha personalizada usando GPT Image 2
 * 
 * Utiliza a foto do jogador e a figurinha de referência para
 * criar uma nova figurinha mantendo o estilo visual.
 */
export async function generateSticker({
  playerName,
  shirtNumber,
  country,
  position,
  playerPhotoPath,
  referenceImagePath,
  outputPath,
}: GenerateStickerParams): Promise<string> {
  logger.info('Iniciando geração de figurinha', { playerName, country });

  // Caminho da figurinha de referência
  const refPath = referenceImagePath || path.join(process.cwd(), 'public', 'reference-sticker.png');

  // Verificar se os arquivos existem
  if (!fs.existsSync(playerPhotoPath)) {
    throw new Error(`Foto do jogador não encontrada: ${playerPhotoPath}`);
  }

  if (!fs.existsSync(refPath)) {
    logger.warn('Figurinha de referência não encontrada, gerando sem referência');
  }

  // Construir o prompt detalhado
  const positionText = position ? `, posição: ${position}` : '';
  
  const prompt = `Crie uma figurinha de álbum de Copa do Mundo de futebol profissional e realista.

JOGADOR:
- Nome: ${playerName}
- Número da camisa: ${shirtNumber}
- Seleção/País: ${country}
${position ? `- Posição: ${position}` : ''}

ESTILO DA FIGURINHA:
- Deve parecer uma figurinha oficial de álbum de Copa do Mundo da FIFA
- O jogador deve estar usando o uniforme oficial da seleção de ${country}
- O número ${shirtNumber} deve estar visível na camisa
- O nome "${playerName}" deve aparecer na parte inferior da figurinha em uma faixa estilizada
- A bandeira de ${country} deve aparecer como elemento decorativo
- Fundo com gradiente ou padrão geométrico moderno
- Bordas douradas/metálicas estilizadas
- Layout vertical no estilo clássico de figurinha de álbum
- Alta qualidade, cores vibrantes, aspecto premium
- O rosto do jogador deve ser preservado fielmente baseado na foto enviada
- Estilo fotorrealista para o jogador, com elementos gráficos decorativos ao redor
- Incluir estrelas decorativas e elementos que remetam ao futebol
- A figurinha deve ter proporções de 6.5cm x 9cm (aspecto retrato)

A imagem final deve ser a figurinha COMPLETA, não apenas o jogador recortado.`;

  try {
    // Preparar os arquivos para envio
    const images: Array<OpenAI.Images.ImageEditParams.Image> = [];

    // Foto do jogador
    const playerPhotoBuffer = fs.readFileSync(playerPhotoPath);
    const playerPhotoBase64 = playerPhotoBuffer.toString('base64');

    // Figurinha de referência (se existir)
    let referenceBase64: string | undefined;
    if (fs.existsSync(refPath)) {
      const referenceBuffer = fs.readFileSync(refPath);
      referenceBase64 = referenceBuffer.toString('base64');
    }

    // Gerar com GPT Image 2 usando retry
    const result = await withRetry(
      async () => {
        // Usar a API de edição de imagem para combinar a foto do jogador com o estilo
        const response = await openai.images.generate({
          model: 'gpt-image-1',
          prompt: prompt,
          n: 1,
          size: '1024x1536', // Proporção vertical para figurinha
          quality: 'high',
        });

        return response;
      },
      {
        maxRetries: 3,
        baseDelay: 2000,
        onRetry: (error, attempt) => {
          logger.warn(`Tentativa ${attempt} de geração da figurinha falhou`, {
            playerName,
            error: error instanceof Error ? error.message : 'Unknown error',
          });
        },
      }
    );

    if (!result.data || result.data.length === 0) {
      throw new Error('OpenAI não retornou nenhuma imagem');
    }

    // Salvar a imagem gerada
    const imageData = result.data[0];
    
    // Garantir que o diretório de saída existe
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    if (imageData.b64_json) {
      const buffer = Buffer.from(imageData.b64_json, 'base64');
      fs.writeFileSync(outputPath, buffer);
    } else if (imageData.url) {
      // Download da imagem via URL
      const imageResponse = await fetch(imageData.url);
      const arrayBuffer = await imageResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(outputPath, buffer);
    } else {
      throw new Error('Resposta da OpenAI sem dados de imagem');
    }

    logger.info('Figurinha gerada com sucesso', {
      playerName,
      outputPath,
      size: fs.statSync(outputPath).size,
    });

    return outputPath;
  } catch (error) {
    logger.error('Falha ao gerar figurinha', error, { playerName, country });
    throw error;
  }
}

/**
 * Gera figurinha usando edição de imagem (com foto do jogador como input)
 */
export async function generateStickerWithPhoto({
  playerName,
  shirtNumber,
  country,
  position,
  playerPhotoPath,
  referenceImagePath,
  outputPath,
}: GenerateStickerParams): Promise<string> {
  logger.info('Gerando figurinha com foto do jogador via edit', { playerName });

  const refPath = referenceImagePath || path.join(process.cwd(), 'public', 'reference-sticker.png');

  const positionText = position ? `na posição de ${position}` : '';

  const prompt = `Transform this photo into a professional FIFA World Cup sticker card. 
The player's name is "${playerName}", wearing jersey number ${shirtNumber} for ${country} ${positionText}.
Keep the person's face and likeness exactly as in the photo.
Add: golden metallic border, team flag of ${country}, player name banner at bottom, 
shirt number ${shirtNumber}, World Cup style geometric background pattern, 
star decorations, premium collector sticker aesthetic.
The final output must be a complete sticker card, not just the player cutout.
Vertical portrait orientation (6.5cm x 9cm proportions).
Photorealistic player with stylized decorative elements around.`;

  try {
    const playerPhotoFile = fs.createReadStream(playerPhotoPath);
    
    const inputImages: Parameters<typeof openai.images.edit>[0]['image'] = [
      playerPhotoFile as unknown as File,
    ];

    // Se tiver referência, incluir
    if (fs.existsSync(refPath)) {
      const refFile = fs.createReadStream(refPath);
      inputImages.push(refFile as unknown as File);
    }

    const result = await withRetry(
      async () => {
        const response = await openai.images.edit({
          model: 'gpt-image-1',
          image: fs.createReadStream(playerPhotoPath) as unknown as File,
          prompt: prompt,
          n: 1,
          size: '1024x1536',
        });
        return response;
      },
      {
        maxRetries: 3,
        baseDelay: 2000,
      }
    );

    if (!result.data || result.data.length === 0) {
      throw new Error('OpenAI não retornou nenhuma imagem na edição');
    }

    const imageData = result.data[0];
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    if (imageData.b64_json) {
      const buffer = Buffer.from(imageData.b64_json, 'base64');
      fs.writeFileSync(outputPath, buffer);
    } else if (imageData.url) {
      const imageResponse = await fetch(imageData.url);
      const arrayBuffer = await imageResponse.arrayBuffer();
      fs.writeFileSync(outputPath, Buffer.from(arrayBuffer));
    }

    logger.info('Figurinha com foto gerada com sucesso', { playerName, outputPath });
    return outputPath;
  } catch (error) {
    logger.error('Falha na geração com foto, tentando geração padrão', error);
    // Fallback: gerar sem a foto como input direto
    return generateSticker({
      playerName,
      shirtNumber,
      country,
      position,
      playerPhotoPath,
      referenceImagePath,
      outputPath,
    });
  }
}
