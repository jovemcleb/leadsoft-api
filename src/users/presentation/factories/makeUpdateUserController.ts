import { FastifyInstance } from "fastify";
import { makeUpdateUserUseCase } from "../../application/factories/makeUpdateUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { UpdateUserController } from "../controllers/UpdateUserController";

export function makeUpdateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const updateUserUseCase = makeUpdateUserUseCase(userRepository);
  return new UpdateUserController(updateUserUseCase);
}
