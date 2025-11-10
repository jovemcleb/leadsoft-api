export interface CommentDocument {
  id: string;
  userId: string;
  targetUserId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
