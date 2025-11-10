import { FastifyInstance } from "fastify";
import { CreateUserUseCase } from "../../application/CreateUserUseCase";
import { CreateUserController } from "../controllers/CreateUserController";
import { makeUserRepository } from "./makeUserRepository";

export function makeCreateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const createUserUseCase = new CreateUserUseCase(userRepository);
  return new CreateUserController(createUserUseCase);
}
