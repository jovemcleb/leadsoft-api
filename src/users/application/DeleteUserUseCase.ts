import { NotFound } from "../../shared/errors/NotFound";
import { UserRepository } from "../domain/ports/UserRepository";

export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFound("Usuário não encontrado");
    }

    await this.userRepository.delete(id);

    return { message: "Usuário deletado com sucesso" };
  }
}
