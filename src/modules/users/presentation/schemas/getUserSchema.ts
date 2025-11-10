import z from "zod";

export const userResponseSchema = z.object({
  id: z.uuid().describe("ID do usuário."),
  name: z.string().describe("Nome do usuário."),
  cpf: z.string().describe("CPF do usuário."),
  email: z.email().describe("Email do usuário."),
  birthdate: z.string().describe("Data de nascimento do usuário."),
  description: z.string().describe("Descrição do usuário."),
  role: z.enum(["candidate", "admin"]).describe("Tipo de usuário."),
  pathImage: z.string().nullable().optional().describe("URL da imagem de perfil do usuário."),
  createdAt: z.string().describe("Data de criação do usuário."),
  updatedAt: z.string().describe("Data da última atualização do usuário."),
});

export const getUserRouteSchema = {
  tags: ["Users"],
  summary: "Buscar usuário pelo ID",
  description:
    "Endpoint para buscar um usuário pelo ID. Retorna os detalhes do usuário se encontrado.",
  params: z.object({ id: z.string().uuid("ID do usuário inválido") }),
  response: {
    200: userResponseSchema,
    404: z.object({
      error: z.string().describe("Usuário não encontrado."),
    }),
  },
} as const;

export type UserResponse = z.infer<typeof userResponseSchema>;
