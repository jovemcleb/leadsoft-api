import { FastifyInstance } from "fastify";
import { ListUsersUseCase } from "../../application/ListUsersUseCase";
import { ListUsersController } from "../controllers/ListUsersController";
import { makeUserRepository } from "./makeUserRepository";

export function makeListUsersController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const listUsersUseCase = new ListUsersUseCase(userRepository);
  return new ListUsersController(listUsersUseCase);
}
