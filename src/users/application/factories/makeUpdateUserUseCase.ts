import { UserRepository } from "../../domain/ports/UserRepository";
import { UpdateUserUseCase } from "../UpdateUserUseCase";

export function makeUpdateUserUseCase(userRepository: UserRepository) {
  return new UpdateUserUseCase(userRepository);
}
