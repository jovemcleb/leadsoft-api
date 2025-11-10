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

    await this.commentRepository.deleteByTargetUserId(id);

    await this.userRepository.delete(id);

    return { message: "Usuário deletado com sucesso" };
  }
}
