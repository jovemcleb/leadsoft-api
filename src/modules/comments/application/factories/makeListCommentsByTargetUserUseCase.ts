import { CommentRepository } from "../../domain/ports/CommentRepository";
import { ListCommentsByTargetUserUseCase } from "../ListCommentsByTargetUserUseCase";

export function makeListCommentsByTargetUserUseCase(
  commentRepository: CommentRepository
) {
  return new ListCommentsByTargetUserUseCase(commentRepository);
}
