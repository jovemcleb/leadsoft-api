import { UserRepository } from "../../domain/ports/UserRepository";
import { ListUsersUseCase } from "../ListUsersUseCase";

export function makeListUsersUseCase(userRepository: UserRepository) {
  return new ListUsersUseCase(userRepository);
}
