import { z } from "zod";

export const createCommentBodySchema = z.object({
  content: z
    .string()
    .min(1, "Conteúdo do comentário é obrigatório")
    .max(500, "Comentário deve ter no máximo 500 caracteres")
    .describe("Conteúdo do comentário"),
  recaptchaToken: z
    .string()
    .min(1, "Token reCAPTCHA é obrigatório")
    .describe("Token de validação reCAPTCHA"),
});

export const createCommentParamsSchema = z.object({
  targetUserId: z
    .uuid("ID do usuário inválido")
    .describe("ID do usuário que receberá o comentário"),
});

const createCommentResponseSchema = z.object({
  id: z.uuid().describe("ID do comentário criado"),
  userId: z.uuid().describe("ID do usuário que fez o comentário"),
  userName: z.string().describe("Nome do usuário que fez o comentário"),
  targetUserId: z.uuid().describe("ID do usuário que recebeu o comentário"),
  content: z.string().describe("Conteúdo do comentário"),
  createdAt: z.date().describe("Data de criação do comentário"),
  updatedAt: z.date().describe("Data da última atualização do comentário"),
});

export const createCommentRouteSchema = {
  tags: ["Comments"],
  summary: "Criar um novo comentário",
  description:
    "Endpoint para criar um novo comentário em um perfil de candidato. O usuário autenticado pode comentar em qualquer perfil de candidato. Requer autenticação.",
  body: createCommentBodySchema,
  params: createCommentParamsSchema,
  response: {
    201: createCommentResponseSchema,
    400: z.object({
      error: z
        .string()
        .describe("Erro de validação (ex: usuário alvo não é candidato)"),
    }),
    404: z.object({
      error: z.string().describe("Usuário alvo não encontrado"),
    }),
  },
};

export const createCommentSchema = {
  body: createCommentBodySchema,
  params: createCommentParamsSchema,
  response: {
    201: createCommentResponseSchema,
  },
};

export type CreateCommentBody = z.infer<typeof createCommentBodySchema>;
export type CreateCommentParams = z.infer<typeof createCommentParamsSchema>;
