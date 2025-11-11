export interface CommentDocument {
  "@metadata"?: {
    "@collection": string;
  };
  id: string;
  userId: string;
  targetUserId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
