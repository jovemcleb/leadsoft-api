import { NotFound } from "../../../shared/errors/NotFound";
import { UserRepository } from "../domain/ports/UserRepository";

export class GetUserByEmailUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(email: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new NotFound("User not found");
    }

    return user;
  }
}
