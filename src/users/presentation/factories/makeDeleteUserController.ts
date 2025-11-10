import { FastifyInstance } from "fastify";
import { makeDeleteUserUseCase } from "../../application/factories/makeDeleteUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { DeleteUserController } from "../controllers/DeleteUserController";

export function makeDeleteUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const deleteUserUseCase = makeDeleteUserUseCase(userRepository);
  return new DeleteUserController(deleteUserUseCase);
}
