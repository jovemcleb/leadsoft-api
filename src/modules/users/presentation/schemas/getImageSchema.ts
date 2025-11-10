import z from "zod";

export const getImageRouteSchema = {
  tags: ["Users"],
  summary: "Recuperar imagem de perfil do usuário",
  description:
    "Endpoint para recuperar a imagem de perfil de um usuário. Retorna a imagem em formato JPEG binário.",
  params: z.object({
    userId: z.uuid("ID do usuário inválido"),
  }),
  response: {
    200: z.unknown().describe("Imagem JPEG binária do perfil do usuário"),
    404: z.object({
      error: z.string().describe("Imagem não encontrada para este usuário."),
    }),
    500: z.object({
      error: z.string().describe("Erro ao recuperar imagem do servidor."),
    }),
  },
};
