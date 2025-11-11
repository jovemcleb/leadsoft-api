import { z } from "zod";

export const listCommentsParamsSchema = z.object({
  targetUserId: z
    .uuid("ID do usuário inválido")
    .describe("ID do usuário cujos comentários serão listados"),
});

export const listCommentsResponseSchema = z.object({
  comments: z.array(
    z.object({
      id: z.uuid().describe("ID do comentário"),
      userId: z.uuid().describe("ID do usuário que fez o comentário"),
      userName: z.string().describe("Nome do usuário que fez o comentário"),
      targetUserId: z.uuid().describe("ID do usuário que recebeu o comentário"),
      content: z.string().describe("Conteúdo do comentário"),
      createdAt: z.date().describe("Data de criação do comentário"),
      updatedAt: z.date().describe("Data da última atualização do comentário"),
    })
  ),
});

export const listCommentsRouteSchema = {
  tags: ["Comments"],
  summary: "Listar comentários de um usuário",
  description:
    "Endpoint para listar todos os comentários de um perfil de candidato. Requer autenticação.",
  params: listCommentsParamsSchema,
  response: {
    200: listCommentsResponseSchema,
    404: z.object({
      error: z.string().describe("Usuário não encontrado"),
    }),
  },
};

export const listCommentsSchema = {
  params: listCommentsParamsSchema,
  response: {
    200: listCommentsResponseSchema,
  },
};

export type ListCommentsParams = z.infer<typeof listCommentsParamsSchema>;
export type ListCommentsResponse = z.infer<typeof listCommentsResponseSchema>;
