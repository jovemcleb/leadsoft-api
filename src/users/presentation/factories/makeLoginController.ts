import { FastifyInstance } from "fastify";
import { LoginUseCase } from "../../application/LoginUseCase";
import { LoginController } from "../controllers/LoginController";
import { makeJwtAdapter } from "./makeJwtAdapter";
import { makeUserRepository } from "./makeUserRepository";

export function makeLoginController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const jwtAdapter = makeJwtAdapter(fastify);
  const loginUseCase = new LoginUseCase(userRepository, jwtAdapter);

  return new LoginController(loginUseCase);
}
