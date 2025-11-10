import { FastifyInstance } from "fastify";
import { makeCreateUserUseCase } from "../../application/factories/makeCreateUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { CreateUserController } from "../controllers/CreateUserController";

export function makeCreateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const createUserUseCase = makeCreateUserUseCase(userRepository);
  return new CreateUserController(createUserUseCase);
}
