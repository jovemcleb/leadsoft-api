import { CreateCommentBody } from "../../presentation/schemas/createCommentSchema";

export type CreateCommentInput = CreateCommentBody & {
  userId: string;
  targetUserId: string;
};
