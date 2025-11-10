import { z } from "zod";

export const deleteCommentParamsSchema = z.object({
  commentId: z.uuid("ID do comentário inválido"),
});

export const deleteCommentResponseSchema = z.object({
  message: z.string().describe("Mensagem de sucesso"),
});

export const deleteCommentRouteSchema = {
  tags: ["Comments"],
  summary: "Deletar um comentário",
  description:
    "Endpoint para deletar um comentário. Apenas o autor ou um admin pode deletar. Requer autenticação.",
  params: deleteCommentParamsSchema,
  response: {
    200: deleteCommentResponseSchema,
    403: z.object({
      error: z.string(),
    }),
    404: z.object({
      error: z.string(),
    }),
  },
};

export const deleteCommentSchema = {
  params: deleteCommentParamsSchema,
  response: {
    200: deleteCommentResponseSchema,
    403: z.object({
      error: z.string(),
    }),
    404: z.object({
      error: z.string(),
    }),
  },
};

export type DeleteCommentParams = z.infer<typeof deleteCommentParamsSchema>;
export type DeleteCommentResponse = z.infer<typeof deleteCommentResponseSchema>;
