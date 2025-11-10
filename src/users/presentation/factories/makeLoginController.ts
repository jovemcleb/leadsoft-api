import { FastifyInstance } from "fastify";
import { makeLoginUseCase } from "../../application/factories/makeLoginUseCase";
import { makeJwtAdapter } from "../../infrastructure/factories/makeJwtAdapter";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { LoginController } from "../controllers/LoginController";

export function makeLoginController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const jwtAdapter = makeJwtAdapter(fastify);
  const loginUseCase = makeLoginUseCase(userRepository, jwtAdapter);

  return new LoginController(loginUseCase);
}
