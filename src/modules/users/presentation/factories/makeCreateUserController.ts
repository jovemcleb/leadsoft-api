import { FastifyInstance } from "fastify";
import { makeCreateUserUseCase } from "../../application/factories/makeCreateUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { CreateUserController } from "../controllers/CreateUserController";
import { ImageUploadAdapter } from "../../../../shared/adapters/ImageUploadAdapter";

export function makeCreateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const createUserUseCase = makeCreateUserUseCase(userRepository);
  const imageUploadAdapter = new ImageUploadAdapter();
  return new CreateUserController(createUserUseCase, imageUploadAdapter);
}
