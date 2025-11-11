import { FastifyRequest } from "fastify";
import { verifyRecaptcha } from "../../../../shared/adapters/RecaptchaAdapter";
import { BadRequest } from "../../../../shared/errors/BadRequest";
import { NotFound } from "../../../../shared/errors/NotFound";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { UserRepository } from "../../../users/domain/ports/UserRepository";
import { CreateCommentUseCase } from "../../application/CreateCommentUseCase";
import {
  CreateCommentBody,
  CreateCommentParams,
} from "../schemas/createCommentSchema";

export class CreateCommentController implements Controller {
  constructor(
    private readonly createCommentUseCase: CreateCommentUseCase,
    private readonly userRepository: UserRepository
  ) {}

  async handle(
    request: FastifyRequest<{
      Body: CreateCommentBody & { recaptchaToken: string };
      Params: CreateCommentParams;
    }>
  ): Promise<IResponse> {
    try {
      const { content, recaptchaToken } = request.body;
      const { targetUserId } = request.params;
      const userId = request.user.account.id;

      if (!recaptchaToken) {
        return {
          statusCode: 400,
          body: { error: "reCAPTCHA token is required" },
        };
      }

      const recaptchaResult = await verifyRecaptcha(recaptchaToken, "comment");
      if (!recaptchaResult.success) {
        return {
          statusCode: 403,
          body: {
            error: `reCAPTCHA verification failed: ${recaptchaResult.error}`,
          },
        };
      }

      const comment = await this.createCommentUseCase.execute({
        userId,
        targetUserId,
        content,
      });

      // Buscar o nome do usuário
      const user = await this.userRepository.findById(userId);

      return {
        statusCode: 201,
        body: {
          ...comment.toPublicDTO(),
          userName: user?.name || "Usuário desconhecido",
        },
      };
    } catch (error) {
      if (error instanceof NotFound) {
        return {
          statusCode: 404,
          body: { error: error.message },
        };
      }

      if (error instanceof BadRequest) {
        return {
          statusCode: 400,
          body: { error: error.message },
        };
      }

      throw error;
    }
  }
}
