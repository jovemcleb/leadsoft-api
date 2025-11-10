import { z } from "zod";

const updateUserBodySchema = z.object({
  name: z.string().min(2).optional(),
  email: z.email().optional(),
  password: z.string().min(4).optional(),
  birthdate: z.coerce.date().optional(),
  description: z.string().max(500).optional(),
  pathImage: z.string().optional(),
});

export type UpdateUserBody = z.infer<typeof updateUserBodySchema>;

export const updateUserRouteSchema = {
  tags: ["Users"],
  summary: "Atualizar dados do usuário",
  description:
    "Permite que o próprio usuário ou um admin atualize os dados do usuário",
  params: z.object({
    id: z.uuid(),
  }),
  body: updateUserBodySchema,
  response: {
    200: z.object({
      message: z.string(),
    }),
    403: z.object({
      error: z.string(),
    }),
    404: z.object({
      error: z.string(),
    }),
  },
};
