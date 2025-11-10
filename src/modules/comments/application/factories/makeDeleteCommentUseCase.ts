import { CommentRepository } from "../../domain/ports/CommentRepository";
import { DeleteCommentUseCase } from "../DeleteCommentUseCase";

export function makeDeleteCommentUseCase(commentRepository: CommentRepository) {
  return new DeleteCommentUseCase(commentRepository);
}
