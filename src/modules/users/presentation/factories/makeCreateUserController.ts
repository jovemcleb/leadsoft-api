import { FastifyInstance } from "fastify";
import { ImageUploadAdapter } from "../../../../shared/adapters/ImageUploadAdapter";
import { JwtAdapter } from "../../../../shared/adapters/JwtAdapter";
import { makeCreateUserUseCase } from "../../application/factories/makeCreateUserUseCase";
import { makeUserRepository } from "../../infrastructure/factories/makeUserRepository";
import { CreateUserController } from "../controllers/CreateUserController";

export function makeCreateUserController(fastify: FastifyInstance) {
  const userRepository = makeUserRepository(fastify);
  const createUserUseCase = makeCreateUserUseCase(userRepository);
  const imageUploadAdapter = new ImageUploadAdapter();
  const jwtAdapter = new JwtAdapter(fastify);
  return new CreateUserController(
    createUserUseCase,
    imageUploadAdapter,
    jwtAdapter
  );
}
