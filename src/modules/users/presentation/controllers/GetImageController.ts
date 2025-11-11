import { FastifyRequest } from "fastify";
import { NotFound } from "../../../../shared/errors/NotFound";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { UserRepository } from "../../domain/ports/UserRepository";

export class GetImageController implements Controller {
  constructor(private readonly userRepository: UserRepository) {}

  async handle(
    request: FastifyRequest<{ Params: { userId: string } }>
  ): Promise<IResponse> {
    try {
      const { userId } = request.params;

      const imageResult = await this.userRepository.getImageBuffer(userId);

      if (!imageResult) {
        return {
          statusCode: 404,
          body: { error: "Imagem não encontrada" },
        };
      }

      return {
        statusCode: 200,
        body: {
          buffer: imageResult.buffer,
          contentType: imageResult.contentType,
        },
      };
    } catch (error) {
      if (error instanceof NotFound) {
        return {
          statusCode: 404,
          body: { error: error.message },
        };
      }

      throw error;
    }
  }
}
