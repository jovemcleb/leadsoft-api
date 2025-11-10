import { UserRepository } from "../domain/ports/UserRepository";

export class ListUsersUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute() {
    const users = await this.userRepository.findAll();

    return {
      users: users.map((user) => user.toPublicDTO()),
    };
  }
}
