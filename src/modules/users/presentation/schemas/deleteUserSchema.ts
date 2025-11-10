import { z } from "zod";

export const deleteUserRouteSchema = {
  tags: ["Users"],
  summary: "Deletar usuário",
  description: "Permite que apenas administradores deletem usuários",
  params: z.object({
    id: z.uuid(),
  }),
  response: {
    200: z.object({
      message: z.string(),
    }),
    404: z.object({
      error: z.string(),
    }),
  },
};
