import { FastifyInstance } from "fastify";
import { ImageUploadAdapter } from "../../../../shared/adapters/ImageUploadAdapter";
import { makeCreateUserUseCase } from "../../application/factories/makeCreateUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { CreateAdminUserController } from "../controllers/CreateAdminUserController";

export function makeCreateAdminUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const createUserUseCase = makeCreateUserUseCase(userRepository);
  const imageUploadAdapter = new ImageUploadAdapter();

  return new CreateAdminUserController(createUserUseCase, imageUploadAdapter);
}
