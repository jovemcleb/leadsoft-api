import { z } from "zod";

export const deleteCommentParamsSchema = z.object({
  targetUserId: z
    .uuid("ID do usuário inválido")
    .describe("ID do usuário que recebeu o comentário"),
  commentId: z
    .uuid("ID do comentário inválido")
    .describe("ID do comentário a ser deletado"),
});

export const deleteCommentResponseSchema = z.object({
  message: z.string().describe("Mensagem de sucesso"),
});

export const deleteCommentRouteSchema = {
  tags: ["Comments"],
  summary: "Deletar um comentário",
  description:
    "Endpoint para deletar um comentário. Apenas o autor do comentário ou um administrador podem deletar. Requer autenticação.",
  params: deleteCommentParamsSchema,
  response: {
    200: deleteCommentResponseSchema,
    403: z.object({
      error: z
        .string()
        .describe("Sem permissão. Apenas o autor ou admin podem deletar."),
    }),
    404: z.object({
      error: z.string().describe("Comentário não encontrado."),
    }),
  },
};

export const deleteCommentSchema = {
  params: deleteCommentParamsSchema,
  response: {
    200: deleteCommentResponseSchema,
    403: z.object({
      error: z
        .string()
        .describe("Sem permissão. Apenas o autor ou admin podem deletar."),
    }),
    404: z.object({
      error: z.string().describe("Comentário não encontrado."),
    }),
  },
};

export type DeleteCommentParams = z.infer<typeof deleteCommentParamsSchema>;
export type DeleteCommentResponse = z.infer<typeof deleteCommentResponseSchema>;
