import { FastifyInstance } from "fastify";
import { makeListUsersUseCase } from "../../application/factories/makeListUsersUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { ListUsersController } from "../controllers/ListUsersController";

export function makeListUsersController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const listUsersUseCase = makeListUsersUseCase(userRepository);
  return new ListUsersController(listUsersUseCase);
}
