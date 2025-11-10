import { Comment } from "../domain/entities/Comment";
import { CommentRepository } from "../domain/ports/CommentRepository";

export class ListCommentsByTargetUserUseCase {
  constructor(private readonly commentRepository: CommentRepository) {}

  async execute(targetUserId: string): Promise<Comment[]> {
    const comments = await this.commentRepository.findByTargetUserId(
      targetUserId
    );
    return comments;
  }
}
