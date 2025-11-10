import { FastifyInstance } from "fastify";
import { makeListCommentsByTargetUserUseCase } from "../../application/factories/makeListCommentsByTargetUserUseCase";
import { makeCommentRepository } from "../../infrastructure/factories/makeCommentRepository";
import { ListCommentsController } from "../controllers/ListCommentsController";

export function makeListCommentsController(fastify: FastifyInstance) {
  const commentRepository = makeCommentRepository(fastify);
  const listCommentsByTargetUserUseCase =
    makeListCommentsByTargetUserUseCase(commentRepository);
  return new ListCommentsController(listCommentsByTargetUserUseCase);
}
