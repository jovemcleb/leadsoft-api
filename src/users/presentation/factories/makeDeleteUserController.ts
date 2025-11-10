import { FastifyInstance } from "fastify";
import { DeleteUserUseCase } from "../../application/DeleteUserUseCase";
import { DeleteUserController } from "../controllers/DeleteUserController";
import { makeUserRepository } from "./makeUserRepository";

export function makeDeleteUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const deleteUserUseCase = new DeleteUserUseCase(userRepository);
  return new DeleteUserController(deleteUserUseCase);
}
