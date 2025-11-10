import { z } from "zod";

export const deleteUserRouteSchema = {
  tags: ["Users"],
  summary: "Deletar usuário",
  description:
    "Permite que apenas administradores deletem usuários. Também deleta todos os comentários do usuário.",
  params: z.object({
    id: z.uuid("ID do usuário inválido"),
  }),
  response: {
    200: z.object({
      message: z.string().describe("Mensagem de sucesso."),
    }),
    403: z.object({
      error: z
        .string()
        .describe(
          "Sem permissão. Apenas administradores podem deletar usuários."
        ),
    }),
    404: z.object({
      error: z.string().describe("Usuário não encontrado."),
    }),
  },
};
