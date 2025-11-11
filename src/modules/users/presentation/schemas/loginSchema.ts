import z from "zod";

const loginBodySchema = z.object({
  email: z.email("Email inválido").describe("Email do usuário"),
  password: z
    .string()
    .min(4, "Senha deve ter no mínimo 4 caracteres")
    .describe("Senha do usuário"),
  recaptchaToken: z.string().describe("Token reCAPTCHA v3 enviado pelo cliente"),
});

export const loginRouteSchema = {
  tags: ["Auth"],
  summary: "Login de usuário",
  description: "Autentica um usuário e retorna um token JWT válido por 1 dia",
  body: loginBodySchema,
  response: {
    200: z.object({
      token: z
        .string()
        .describe("Token JWT para autenticação em requisições futuras"),
    }),
    401: z.object({
      error: z.string().describe("Email ou senha inválidos"),
    }),
  },
};

export type LoginBody = z.infer<typeof loginBodySchema>;
