import { z } from "zod";

export const createCommentBodySchema = z.object({
  content: z
    .string()
    .min(1, "Conteúdo do comentário é obrigatório")
    .max(500, "Comentário deve ter no máximo 500 caracteres"),
});

export const createCommentParamsSchema = z.object({
  targetUserId: z.uuid("ID do usuário inválido"),
});

export const createCommentSchema = {
  tags: ["Comments"],
  summary: "Criar um novo comentário",
  description:
    "Endpoint para criar um novo comentário em um perfil de candidato. Requer autenticação.",
  body: createCommentBodySchema,
  params: createCommentParamsSchema,
  response: {
    201: z.object({
      id: z.uuid("ID do comentário criado"),
      userId: z.uuid("ID do usuário que fez o comentário"),
      targetUserId: z.uuid("ID do usuário que recebeu o comentário"),
      content: z.string().describe("Conteúdo do comentário"),
      createdAt: z.date().describe("Data de criação do comentário"),
      updatedAt: z.date().describe("Data da última atualização do comentário"),
    }),
    400: z.object({
      error: z.string(),
    }),
    404: z.object({
      error: z.string(),
    }),
  },
};

export type CreateCommentBody = z.infer<typeof createCommentBodySchema>;
export type CreateCommentParams = z.infer<typeof createCommentParamsSchema>;
