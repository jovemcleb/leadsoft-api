import { FastifyInstance } from "fastify";
import { makeGetUserByIdUseCase } from "../../application/factories/makeGetUserByIdUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { GetUserController } from "../controllers/GetUserController";

export function makeGetUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const getUserByIdUseCase = makeGetUserByIdUseCase(userRepository);
  return new GetUserController(getUserByIdUseCase);
}
