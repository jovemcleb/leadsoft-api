import { FastifyInstance } from "fastify";
import { GetUserByIdUseCase } from "../../application/GetUserByIdUseCase";
import { GetUserController } from "../controllers/GetUserController";
import { makeUserRepository } from "./makeUserRepository";

export function makeGetUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
  return new GetUserController(getUserByIdUseCase);
}
