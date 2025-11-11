import { CreateCommentBody } from "../../presentation/schemas/createCommentSchema";

export type CreateCommentInput = Omit<CreateCommentBody, "recaptchaToken"> & {
  userId: string;
  targetUserId: string;
};
