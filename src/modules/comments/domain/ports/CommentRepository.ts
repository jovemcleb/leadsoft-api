import { Comment } from "../entities/Comment";

export interface CommentRepository {
  create(comment: Comment): Promise<void>;
  findById(id: string): Promise<Comment | null>;
  findByTargetUserId(targetUserId: string): Promise<Comment[]>;
  delete(id: string): Promise<void>;
  deleteByUserId(userId: string): Promise<void>;
  deleteByTargetUserId(targetUserId: string): Promise<void>;
}
