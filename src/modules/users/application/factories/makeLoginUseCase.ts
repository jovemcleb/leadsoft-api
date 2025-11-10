import { IJwtAdapter } from "../../../../shared/interfaces/IJwtAdapter";
import { UserRepository } from "../../domain/ports/UserRepository";
import { LoginUseCase } from "../LoginUseCase";

export function makeLoginUseCase(
  userRepository: UserRepository,
  jwtAdapter: IJwtAdapter
) {
  return new LoginUseCase(userRepository, jwtAdapter);
}
