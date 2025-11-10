import { UserRepository } from "../../domain/ports/UserRepository";
import { GetUserByIdUseCase } from "../GetUserByIdUseCase";

export function makeGetUserByIdUseCase(userRepository: UserRepository) {
  return new GetUserByIdUseCase(userRepository);
}
