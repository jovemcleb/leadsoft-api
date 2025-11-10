import { UserRepository } from "../../domain/ports/UserRepository";
import { DeleteUserUseCase } from "../DeleteUserUseCase";

export function makeDeleteUserUseCase(userRepository: UserRepository) {
  return new DeleteUserUseCase(userRepository);
}
