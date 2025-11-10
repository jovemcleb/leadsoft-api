import { FastifyInstance } from "fastify";
import { makeDeleteCommentUseCase } from "../../application/factories/makeDeleteCommentUseCase";
import { makeCommentRepository } from "../../infrastructure/factories/makeCommentRepository";
import { DeleteCommentController } from "../controllers/DeleteCommentController";

export function makeDeleteCommentController(fastify: FastifyInstance) {
  const commentRepository = makeCommentRepository(fastify);
  const deleteCommentUseCase = makeDeleteCommentUseCase(commentRepository);
  return new DeleteCommentController(deleteCommentUseCase);
}
