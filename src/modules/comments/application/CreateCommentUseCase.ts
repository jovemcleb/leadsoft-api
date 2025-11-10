import { BadRequest } from "../../../shared/errors/BadRequest";
import { NotFound } from "../../../shared/errors/NotFound";
import { UserRepository } from "../../users/domain/ports/UserRepository";
import { Comment } from "../domain/entities/Comment";
import { CommentRepository } from "../domain/ports/CommentRepository";
import { CreateCommentInput } from "./dto/CreateCommentInput";

export class CreateCommentUseCase {
  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(input: CreateCommentInput): Promise<Comment> {
    const targetUser = await this.userRepository.findById(input.targetUserId);

    if (!targetUser) {
      throw new NotFound("Usuário alvo não encontrado");
    }

    if (targetUser.role !== "candidate") {
      throw new BadRequest("Só é possível comentar em perfis de candidatos");
    }

    const comment = Comment.create(input);
    await this.commentRepository.create(comment);

    return comment;
  }
}
