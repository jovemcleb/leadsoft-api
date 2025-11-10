import { UserRepository } from "../../domain/ports/UserRepository";
import { CreateUserUseCase } from "../CreateUserUseCase";

export function makeCreateUserUseCase(userRepository: UserRepository) {
  return new CreateUserUseCase(userRepository);
}
