import { z } from "zod";

export const listUsersRouteSchema = {
  tags: ["Users"],
  summary: "Listar todos os usuários",
  description: "Retorna lista de todos os usuários cadastrados (sem senha)",
  response: {
    200: z.object({
      users: z.array(
        z.object({
          id: z.uuid(),
          name: z.string(),
          cpf: z.string(),
          email: z.email(),
          birthdate: z.string(),
          description: z.string(),
          role: z.enum(["candidate", "admin"]),
          pathImage: z.string().optional(),
        })
      ),
    }),
  },
};
