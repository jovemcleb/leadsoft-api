import { NotFound } from "../../../shared/errors/NotFound";
import { UserRepository } from "../domain/ports/UserRepository";

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFound("User not found");
    }

    return user;
  }
}
