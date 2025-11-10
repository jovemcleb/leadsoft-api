import { FastifyInstance } from "fastify";
import { UpdateUserUseCase } from "../../application/UpdateUserUseCase";
import { UpdateUserController } from "../controllers/UpdateUserController";
import { makeUserRepository } from "./makeUserRepository";

export function makeUpdateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const updateUserUseCase = new UpdateUserUseCase(userRepository);
  return new UpdateUserController(updateUserUseCase);
}
