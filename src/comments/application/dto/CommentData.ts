import { CreateCommentInput } from "./CreateCommentInput";

export type CommentData = CreateCommentInput & {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};
