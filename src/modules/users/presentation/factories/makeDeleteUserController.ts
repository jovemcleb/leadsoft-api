import { FastifyInstance } from "fastify";
import { makeDeleteUserUseCase } from "../../application/factories/makeDeleteUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { makeCommentRepository } from "../../../comments/infrastructure/factories/makeCommentRepository";
import { DeleteUserController } from "../controllers/DeleteUserController";

export function makeDeleteUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const commentRepository = makeCommentRepository(fastify);
  const deleteUserUseCase = makeDeleteUserUseCase(
    userRepository,
    commentRepository
  );
  return new DeleteUserController(deleteUserUseCase);
}
