import { UserRepository } from "../../../users/domain/ports/UserRepository";
import { CommentRepository } from "../../domain/ports/CommentRepository";
import { CreateCommentUseCase } from "../CreateCommentUseCase";

export function makeCreateCommentUseCase(
  commentRepository: CommentRepository,
  userRepository: UserRepository
) {
  return new CreateCommentUseCase(commentRepository, userRepository);
}
