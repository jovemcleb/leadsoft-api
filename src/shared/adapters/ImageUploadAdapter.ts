import sharp from "sharp";
import { BadRequest } from "../errors/BadRequest";

export interface ImageBuffer {
  buffer: Buffer;
  mimeType: string;
  filename: string;
}

export class ImageUploadAdapter {
  private readonly REQUIRED_WIDTH = 1080;
  private readonly REQUIRED_HEIGHT = 1080;
  private readonly MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

  async validateAndProcessImage(
    fileBuffer: Buffer,
    filename: string
  ): Promise<ImageBuffer> {
    if (fileBuffer.length > this.MAX_FILE_SIZE) {
      throw new BadRequest("Arquivo muito grande. Máximo: 5MB");
    }

    try {
      const metadata = await sharp(fileBuffer).metadata();

      if (
        metadata.width !== this.REQUIRED_WIDTH ||
        metadata.height !== this.REQUIRED_HEIGHT
      ) {
        throw new BadRequest(
          `Imagem deve ter dimensões exatas de ${this.REQUIRED_WIDTH}x${this.REQUIRED_HEIGHT}px. ` +
            `Recebido: ${metadata.width}x${metadata.height}px`
        );
      }

      const allowedFormats = ["jpeg", "png", "webp"];
      if (!metadata.format || !allowedFormats.includes(metadata.format)) {
        throw new BadRequest(
          `Formato não permitido. Formatos aceitos: ${allowedFormats.join(
            ", "
          )}`
        );
      }

      // Não processar a imagem, apenas retornar o buffer original
      let mimeType: string;

      if (metadata.format === "png") {
        mimeType = "image/png";
      } else if (metadata.format === "webp") {
        mimeType = "image/webp";
      } else {
        mimeType = "image/jpeg";
      }

      return {
        buffer: fileBuffer, // Retorna o buffer original sem processamento
        mimeType,
        filename: this.sanitizeFilename(filename),
      };
    } catch (error) {
      if (error instanceof BadRequest) {
        throw error;
      }

      throw new BadRequest(
        "Erro ao processar imagem. Verifique se é uma imagem válida."
      );
    }
  }

  private sanitizeFilename(filename: string): string {
    const sanitized = filename
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .toLowerCase()
      .slice(0, 100);

    return sanitized || "image.jpg";
  }
}
