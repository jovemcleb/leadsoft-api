import { FastifyRequest } from "fastify";
import {
  Controller,
  IResponse,
} from "../../../../shared/interfaces/IController";
import { UserRepository } from "../../../users/domain/ports/UserRepository";
import { ListCommentsByTargetUserUseCase } from "../../application/ListCommentsByTargetUserUseCase";
import { ListCommentsParams } from "../schemas/listCommentsSchema";

export class ListCommentsController implements Controller {
  constructor(
    private readonly listCommentsByTargetUserUseCase: ListCommentsByTargetUserUseCase,
    private readonly userRepository: UserRepository
  ) {}

  async handle(
    request: FastifyRequest<{ Params: ListCommentsParams }>
  ): Promise<IResponse> {
    try {
      const { targetUserId } = request.params;

      const comments = await this.listCommentsByTargetUserUseCase.execute(
        targetUserId
      );

      // Buscar os nomes dos usuários que fizeram os comentários
      const commentsWithUserNames = await Promise.all(
        comments.map(async (comment) => {
          const user = await this.userRepository.findById(comment.userId);
          return {
            ...comment.toPublicDTO(),
            userName: user?.name || "Usuário desconhecido",
          };
        })
      );

      return {
        statusCode: 200,
        body: {
          comments: commentsWithUserNames,
        },
      };
    } catch (error) {
      throw error;
    }
  }
}
