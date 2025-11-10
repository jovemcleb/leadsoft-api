import { FastifyInstance } from "fastify";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { GetImageController } from "../controllers/GetImageController";

export function makeGetImageController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  return new GetImageController(userRepository);
}
