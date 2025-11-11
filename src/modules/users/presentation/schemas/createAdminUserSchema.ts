import z from "zod";

function isValidCPF(cpf: string): boolean {
  cpf = cpf.replace(/[^\d]/g, "");

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cpf.charAt(9))) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  digit = 11 - (sum % 11);
  if (digit >= 10) digit = 0;
  if (digit !== parseInt(cpf.charAt(10))) return false;

  return true;
}

export const createAdminUserRouteSchema = {
  tags: ["Admin"],
  summary: "Criar usuário (incluindo admins) - Apenas Admins",
  description:
    "Endpoint protegido para admins criarem usuários com qualquer role (candidate ou admin). Requer autenticação e permissão de admin.",
  consumes: ["multipart/form-data"],
  security: [{ bearerAuth: [] }],
  body: z.object({
    name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres"),
    cpf: z
      .string()
      .regex(
        /^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/,
        "CPF deve estar no formato XXX.XXX.XXX-XX ou apenas números"
      )
      .refine(isValidCPF, "CPF inválido"),
    email: z.email("Email inválido"),
    password: z.string().min(4, "Senha deve ter no mínimo 4 caracteres"),
    birthdate: z.coerce.date(),
    description: z
      .string()
      .max(500, "Descrição deve ter no máximo 500 caracteres"),
    role: z
      .enum(["candidate", "admin"])
      .describe("Role do usuário a ser criado"),
    image: z.instanceof(File).optional(),
  }),
  response: {
    201: z.object({
      id: z.uuid().describe("ID do usuário criado."),
    }),
    400: z.object({
      error: z.string().describe("Erro de validação dos dados ou imagem."),
    }),
    401: z.object({
      error: z.string().describe("Token de autenticação inválido ou ausente."),
    }),
    403: z.object({
      error: z.string().describe("Usuário não tem permissão de admin."),
    }),
    409: z.object({
      error: z.string().describe("Email ou CPF já cadastrado."),
    }),
  },
};
