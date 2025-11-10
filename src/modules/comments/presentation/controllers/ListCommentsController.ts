import { FastifyRequest } from "fastify";
import { Controller, IResponse } from "../../../../shared/interfaces/IController";
import { ListCommentsByTargetUserUseCase } from "../../application/ListCommentsByTargetUserUseCase";
import { ListCommentsParams } from "../schemas/listCommentsSchema";

export class ListCommentsController implements Controller {
  constructor(
    private readonly listCommentsByTargetUserUseCase: ListCommentsByTargetUserUseCase
  ) {}

  async handle(
    request: FastifyRequest<{ Params: ListCommentsParams }>
  ): Promise<IResponse> {
    try {
      const { targetUserId } = request.params;

      const comments = await this.listCommentsByTargetUserUseCase.execute(
        targetUserId
      );

      return {
        statusCode: 200,
        body: {
          comments: comments.map((comment) => comment.toPublicDTO()),
        },
      };
    } catch (error) {
      throw error;
    }
  }
}
