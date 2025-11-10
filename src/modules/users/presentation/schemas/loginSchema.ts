import z from "zod";

export const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(4, "Senha deve ter no mínimo 4 caracteres"),
});

export const loginRouteSchema = {
  tags: ["Auth"],
  summary: "Login de usuário",
  description: "Autentica um usuário e retorna um token JWT",
  body: loginSchema,
  response: {
    200: z.object({
      token: z.string().describe("Token JWT"),
    }),
    401: z.object({
      error: z.string().describe("Mensagem de erro"),
    }),
  },
};

export type LoginBody = z.infer<typeof loginSchema>;
