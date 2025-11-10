import { UserRepository } from "../../domain/ports/UserRepository";
import { CommentRepository } from "../../../comments/domain/ports/CommentRepository";
import { DeleteUserUseCase } from "../DeleteUserUseCase";

export function makeDeleteUserUseCase(
  userRepository: UserRepository,
  commentRepository: CommentRepository
) {
  return new DeleteUserUseCase(userRepository, commentRepository);
}
