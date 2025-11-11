import { FastifyInstance } from "fastify";
import { makeUserRepository } from "../../../users/infrastructure/factories/makeUserRepository";
import { makeCreateCommentUseCase } from "../../application/factories/makeCreateCommentUseCase";
import { makeCommentRepository } from "../../infrastructure/factories/makeCommentRepository";
import { CreateCommentController } from "../controllers/CreateCommentController";

export function makeCreateCommentController(fastify: FastifyInstance) {
  const commentRepository = makeCommentRepository(fastify);
  const userRepository = makeUserRepository(fastify);
  const createCommentUseCase = makeCreateCommentUseCase(
    commentRepository,
    userRepository
  );
  return new CreateCommentController(createCommentUseCase, userRepository);
}
