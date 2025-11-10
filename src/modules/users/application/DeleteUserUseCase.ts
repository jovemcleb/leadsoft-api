import { NotFound } from "../../../shared/errors/NotFound";
import { CommentRepository } from "../../comments/domain/ports/CommentRepository";
import { UserRepository } from "../domain/ports/UserRepository";

export class DeleteUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly commentRepository: CommentRepository
  ) {}

  async execute(id: string) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFound("Usuário não encontrado");
    }

    // Deleta todos os comentários feitos pelo usuário
    await this.commentRepository.deleteByUserId(id);

    // Deleta todos os comentários no perfil do usuário
    await this.commentRepository.deleteByTargetUserId(id);

    // Deleta o usuário
    await this.userRepository.delete(id);

    return { message: "Usuário deletado com sucesso" };
  }
}
