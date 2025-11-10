import { z } from "zod";

const updateUserBodySchema = z.object({
  name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres").optional(),
  email: z.email("Email inválido").optional(),
  password: z
    .string()
    .min(4, "Senha deve ter no mínimo 4 caracteres")
    .optional(),
  birthdate: z.coerce.date().optional(),
  description: z
    .string()
    .max(500, "Descrição deve ter no máximo 500 caracteres")
    .optional(),
  pathImage: z.string().optional(),
});

export const updateUserRouteSchema = {
  tags: ["Users"],
  summary: "Atualizar dados do usuário",
  description:
    "Permite que o próprio usuário ou um admin atualize os dados do usuário. Retorna os dados atualizados.",
  params: z.object({
    id: z.uuid("ID do usuário inválido"),
  }),
  body: updateUserBodySchema,
  response: {
    200: z.object({
      id: z.uuid().describe("ID do usuário."),
      name: z.string().describe("Nome do usuário."),
      cpf: z.string().describe("CPF do usuário."),
      email: z.email().describe("Email do usuário."),
      birthdate: z.string().describe("Data de nascimento do usuário."),
      description: z.string().describe("Descrição do usuário."),
      role: z.enum(["candidate", "admin"]).describe("Tipo de usuário."),
      pathImage: z
        .string()
        .nullable()
        .optional()
        .describe("URL da imagem de perfil do usuário."),
      createdAt: z.string().describe("Data de criação do usuário."),
      updatedAt: z.string().describe("Data da última atualização do usuário."),
    }),
    403: z.object({
      error: z.string().describe("Sem permissão para atualizar este usuário."),
    }),
    404: z.object({
      error: z.string().describe("Usuário não encontrado."),
    }),
  },
};

export type UpdateUserBody = z.infer<typeof updateUserBodySchema>;
