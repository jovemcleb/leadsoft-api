import { z } from "zod";

const listUsersResponseSchema = z.object({
  users: z.array(
    z.object({
      id: z.uuid().describe("ID do usuário."),
      name: z.string().describe("Nome do usuário."),
      cpf: z.string().describe("CPF do usuário."),
      email: z.email().describe("Email do usuário."),
      birthdate: z.string().describe("Data de nascimento do usuário."),
      description: z.string().describe("Descrição do usuário."),
      role: z.enum(["candidate", "admin"]).describe("Tipo de usuário."),
      pathImage: z
        .string()
        .optional()
        .describe("Caminho da imagem do usuário."),
      createdAt: z.string().describe("Data de criação do usuário."),
      updatedAt: z.string().describe("Data da última atualização do usuário."),
    })
  ),
});

export const listUsersRouteSchema = {
  tags: ["Users"],
  summary: "Listar todos os usuários",
  description:
    "Retorna lista de todos os usuários cadastrados (sem senha, apenas dados públicos)",
  response: {
    200: listUsersResponseSchema,
  },
};

export type ListUsersResponse = z.infer<typeof listUsersResponseSchema>;
