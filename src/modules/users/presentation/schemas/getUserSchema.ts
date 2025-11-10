import z from "zod";

export const userResponseSchema = z.object({
  id: z.uuid().describe("ID do usuário."),
  name: z.string().describe("Nome do usuário."),
  cpf: z.string().describe("CPF do usuário."),
  email: z.email().describe("Email do usuário."),
  password: z.string().describe("Senha do usuário."),
  birthdate: z.string().describe("Data de nascimento do usuário."),
  description: z.string().describe("Descrição do usuário."),
  role: z.enum(["candidate", "admin"]).describe("Tipo de usuário."),
  pathImage: z.string().optional().describe("Caminho da imagem do usuário."),
});

export const getUserRouteSchema = {
  tags: ["Users"],
  summary: "Buscar usuário pelo ID",
  description:
    "Endpoint para buscar um usuário pelo ID. Retorna os detalhes do usuário se encontrado.",
  params: z.object({ id: z.string() }),
  response: { 200: userResponseSchema },
} as const;

export type UserResponse = z.infer<typeof userResponseSchema>;
