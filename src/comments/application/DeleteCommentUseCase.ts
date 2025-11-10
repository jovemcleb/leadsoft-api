import { Forbidden } from "../../users/domain/errors/Forbidden";
import { CommentNotFound } from "../domain/errors/CommentNotFound";
import { CommentRepository } from "../domain/ports/CommentRepository";

interface DeleteCommentInput {
  commentId: string;
  currentUserId: string;
  currentUserRole: string[];
}

export class DeleteCommentUseCase {
  constructor(private readonly commentRepository: CommentRepository) {}

  async execute(input: DeleteCommentInput): Promise<void> {
    const comment = await this.commentRepository.findById(input.commentId);
    if (!comment) {
      throw new CommentNotFound();
    }

    const isAuthor = comment.userId === input.currentUserId;
    const isAdmin = input.currentUserRole.includes("admin");

    if (!isAuthor && !isAdmin) {
      throw new Forbidden(
        "Você não tem permissão para deletar este comentário"
      );
    }

    await this.commentRepository.delete(input.commentId);
  }
}
