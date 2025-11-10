import { FastifyRequest } from "fastify";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { Forbidden } from "../../../users/domain/errors/Forbidden";
import { DeleteCommentUseCase } from "../../application/DeleteCommentUseCase";
import { CommentNotFound } from "../../domain/errors/CommentNotFound";
import { DeleteCommentParams } from "../schemas/deleteCommentSchema";

export class DeleteCommentController implements Controller {
  constructor(private readonly deleteCommentUseCase: DeleteCommentUseCase) {}

  async handle(
    request: FastifyRequest<{ Params: DeleteCommentParams }>
  ): Promise<IResponse> {
    try {
      const { commentId } = request.params;
      const currentUserId = request.user.account.id;
      const currentUserRole = request.user.account.role;

      await this.deleteCommentUseCase.execute({
        commentId,
        currentUserId,
        currentUserRole,
      });

      return {
        statusCode: 200,
        body: {
          message: "Comentário deletado com sucesso",
        },
      };
    } catch (error) {
      if (error instanceof CommentNotFound) {
        return {
          statusCode: 404,
          body: { error: error.message },
        };
      }

      if (error instanceof Forbidden) {
        return {
          statusCode: 403,
          body: { error: error.message },
        };
      }

      throw error;
    }
  }
}
